import React from "react";
import PaymentPage from "../components/PaymentPage";
import connectDB from "@/db/connectDB";
import { notFound } from "next/navigation";
import User from "@/models/User";

const Username = async ({ params }) => {
  const { username } = await params;

  await connectDB();

  const user = await User.findOne({ username });

  if (!user) {
    notFound();
  }

  return <PaymentPage username={username} />;
};

export default Username;

export async function generateMetadata({ params }) {
  const { username } = await params;

  return {
    title: `${username}-Get Me A Chai`,
  };
}
