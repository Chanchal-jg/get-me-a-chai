"use server";
import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDB";
import User from "@/models/User";

export const createOrder = async (amount, to_username, paymentForm) => {
  await connectDB();
  let user = await User.findOne({ username: to_username });
  const secret = user.razorpaySecret;
  const razorpay = new Razorpay({
    key_id: user.razorpayId,
    key_secret: secret,
  });

  const options = {
    amount: Number.parseInt(amount),
    currency: "INR",
  };
  let x = await razorpay.orders.create(options);
  await Payment.create({
    orderId: x.id,
    amount: Number(amount),
    name: paymentForm.name,
    to_user: to_username,
    message: paymentForm.message,
  });
  return x;
};
export const fetchUser = async (username) => {
  await connectDB();

  const user = await User.findOne({ username }).lean();

  return user ? JSON.parse(JSON.stringify(user)) : {};
};
export const fetchPayments = async (username) => {
  await connectDB();
  //Find all payments sorted by decreasing order of amount and flatten the _id field
  let payments = await Payment.find({ to_user: username, done: "true" })
    .sort({ amount: -1 })
    .lean();
  return JSON.parse(JSON.stringify(payments));
};
export const updateProfile = async (oldUsername, data) => {
  await connectDB();

  const profileData = Object.fromEntries(data);

  if (oldUsername !== profileData.username) {
    const existingUser = await User.findOne({
      username: profileData.username,
    });

    if (existingUser) {
      throw new Error("Username already exists");
    }
    await User.updateOne(
      { username: oldUsername }, // use username instead of email
      profileData,
    );
    //Now update all the usernames in Payment table
    await Payment.updateMany(
      { to_user: oldUsername },
      { to_user: profileData.username },
    );
  } else {
    await User.updateOne({ username: oldUsername }, profileData);
  }
};
