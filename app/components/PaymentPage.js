"use client";
import React, { useState, useEffect } from "react";
import Script from "next/script";
import { fetchUser, fetchPayments, createOrder } from "@/actions/userActions";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

export default function PaymentPage({ username }) {
  const [paymentForm, setpaymentForm] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentUser, setcurrentUser] = useState({});
  const [payments, setpayments] = useState([]);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    getData();
  }, [username]);

  useEffect(() => {
    if (searchParams.get("paymentDone") == "true") {
      toast("Thanks for donate !", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
    router.push(`/${username}`);
  }, []);

  const handlechange = (e) => {
    setpaymentForm({
      ...paymentForm,
      [e.target.name]: e.target.value,
    });
  };
  const getData = async () => {
    let user = await fetchUser(username);
    setcurrentUser(user);
    let payments = await fetchPayments(username);
    setpayments(payments);
  };

  const handlePayment = async (amount) => {
    let a = await createOrder(amount, username, paymentForm);

    const options = {
      key: currentUser.razorpayId,

      amount: a.amount,
      currency: "INR",
      name: "Get Me A Chai",
      description: "Test Transaction",
      order_id: a.id, // replace with actual order id
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,

      prefill: {
        name: "Joy",
        email: "joy@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <div className="relative">
        <div className="cover w-full overflow-hidden">
          <img
            src={currentUser?.coverPic || "/default-cover.jpg"}
            alt="Cover"
            className="w-full h-[200] md:h-[350] object-cover"
            loading="lazy"
          />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 -bottom-12 md:-bottom-16 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white bg-white">
          <img
            src={currentUser?.profilePic || "/default-avatar.png"}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="info flex flex-col items-center justify-center mt-16 md:mt-20 gap-2 px-4 text-center">
        <h1 className="font-bold">@{username}</h1>
        <div className="text-slate-500">Lets help {username} get a chai !</div>
        <div className="text-slate-500">
          {payments.length} payments received · ₹
          {payments.reduce((total, payment) => total + payment.amount, 0) / 100}{" "}
          raised
        </div>
      </div>
      <div className="payment flex flex-col md:flex-row gap-4 w-[90%] md:w-[80%] mx-auto my-10 ">
        <div className="supporters w-full lg:w-1/2 bg-slate-900 p-5 rounded-lg h-[350px]">
          <h2 className="text-2xl font-bold">Supporters</h2>
          <div className="flex">
            <ul className="p-5 gap-2 flex-1 overflow-y-auto">
              {payments.length == 0 && <li>No payment yet</li>}
              {payments.map((p) => {
                return (
                  <li key={p._id} className="flex items-center gap-2 text-sm">
                    <img
                      className="w-7 rounded-full overflow-hidden"
                      src="/image/avatar.gif"
                      alt=""
                    />
                    <span>
                      {p.name} <b>₹{p.amount / 100}</b> "{p.message}"
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="makePayment w-full md:w-1/2 bg-slate-900 p-5 rounded-lg h-[350px]">
          <h2 className="text-2xl font-bold ">Make a payment</h2>

          <div className="p-5 flex flex-col gap-4">
            <input
              onChange={handlechange}
              value={paymentForm.name}
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 rounded-lg bg-slate-800  outline-none"
            />
            <input
              onChange={handlechange}
              value={paymentForm.message}
              name="message"
              type="text"
              placeholder="Enter your message"
              className="w-full p-2 rounded-lg bg-slate-800  outline-none"
            />
            <input
              onChange={handlechange}
              value={paymentForm.amount}
              name="amount"
              type="number"
              placeholder="Enter amount"
              className="w-full p-2 rounded-lg bg-slate-800  outline-none"
            />

            <button
              onClick={() => handlePayment(paymentForm.amount * 100)}
              className="cursor-pointer bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden disabled:bg-slate-500 disabled:from-cyan-200"
              disabled={
                paymentForm.name.length < 3 ||
                paymentForm.message.length < 4 ||
                paymentForm.amount.length < 1
              }
            >
              Donate
            </button>
            <div className="chooseAmount flex gap-2 justify-center">
              <button
                onClick={() => handlePayment(2000)}
                className="cursor-pointer bg-slate-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden"
              >
                Pay ₹20
              </button>

              <button
                onClick={() => handlePayment(5000)}
                className="cursor-pointer bg-slate-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden"
              >
                Pay ₹50
              </button>
              <button
                onClick={() => handlePayment(10000)}
                className="cursor-pointer bg-slate-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden"
              >
                Pay ₹100
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
