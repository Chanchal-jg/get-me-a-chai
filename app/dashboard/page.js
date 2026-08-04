"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchUser, updateProfile } from "@/actions/userActions";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    profilePic: "",
    coverPic: "",
    razorpayId: "",
    razorpaySecret: "",
  });

  useEffect(() => {
    document.title = "Dashboard-Get Me A Chai";
    if (status === "loading") return;

    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    if (session?.user?.username) {
      getData();
    }
  }, [status, session]);

  const getData = async () => {
    if (!session?.user?.username) return;

    const user = await fetchUser(session.user.username);

    if (!user) return;

    setForm({
      name: user.name || "",
      email: user.email || "",
      username: user.username || "",
      profilePic: user.profilePic || "",
      coverPic: user.coverPic || "",
      razorpayId: user.razorpayId || "",
      razorpaySecret: user.razorpaySecret || "",
    });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (formData) => {
    await updateProfile(session.user.username, formData);

    toast("Profile updated !", {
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
  };

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  if (!session) {
    return null;
  }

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
      <div className="container mx-auto py-5 w-[95vw] md:w-[70vw] flex flex-col justify-center items-center md:p-10">
        <h1 className="font-bold text-xl md:text-3xl text-center">
          Welcome to your dashboard
        </h1>

        <p className="text-slate-400 mb-5">
          You are logged in as {session.user.name}
        </p>

        <form
          action={handleSubmit}
          className="w-[90%] md:w-[80%] flex flex-col gap-2"
        >
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Profile Picture URL</label>
          <input
            type="text"
            name="profilePic"
            value={form.profilePic}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Cover Picture URL</label>
          <input
            type="text"
            name="coverPic"
            value={form.coverPic}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Razorpay ID</label>
          <input
            type="text"
            name="razorpayId"
            value={form.razorpayId}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <label>Razorpay Secret</label>
          <input
            type="text"
            name="razorpaySecret"
            value={form.razorpaySecret}
            onChange={handleChange}
            className="w-full p-2 rounded-lg bg-slate-800"
          />

          <button
            type="submit"
            className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2 text-center leading-5 rounded-lg overflow-hidden cursor-pointer"
          >
            Save
          </button>
        </form>
      </div>
    </>
  );
};
export default Dashboard;
