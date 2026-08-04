import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import connectDB from "@/db/connectDB";
import Payment from "@/models/Payment";
import User from "@/models/User";

export const POST = async (req) => {
  await connectDB();
  let body = await req.formData();
  body = Object.fromEntries(body);

  //Check if razorpay order id is present in the database
  const paymentRecord = await Payment.findOne({
    orderId: body.razorpay_order_id,
  });

  if (!paymentRecord) {
    return NextResponse.json(
      { success: false, message: "Payment record not found" },
      { status: 404 },
    );
  }

  //Fetch the razorpay secret of the user who getting payment
  let user = await User.findOne({ username: paymentRecord.to_user });

  const secret = user.razorpaySecret;

  // Verify the payment
  const verifiedPayment = validatePaymentVerification(
    {
      order_id: body.razorpay_order_id,
      payment_id: body.razorpay_payment_id,
    },
    body.razorpay_signature,
    secret,
  );

  if (verifiedPayment) {
    // Update the payment record in the database
    await Payment.updateOne(
      { orderId: body.razorpay_order_id },
      {
        $set: {
          status: "success",
          done: true,
          razorpay_payment_id: body.razorpay_payment_id,
          razorpay_signature: body.razorpay_signature,
          updatedAt: new Date(),
        },
      },
    );

    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_URL}/${paymentRecord.to_user}?paymentDone=true`,
    );
  } else {
    return NextResponse.json(
      { success: false, message: "Payment verification failed" },
      { status: 400 },
    );
  }
};
