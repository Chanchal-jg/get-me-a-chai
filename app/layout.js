import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SessionWrapper from "./components/SessionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Get me a chai- Crowd funding platform for tea lovers",
  description:
    "Get me a chai is a crowd funding platform for tea lovers. We are on a mission to connect tea lovers with tea makers and help them grow their businesses. We believe that tea is not just a beverage, but a culture and a way of life. Join us in our journey to make the world a better place, one cup of tea at a time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col text-white">
        <SessionWrapper>
          <Navbar />
          <div className="min-h-[85vh] bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]">
            {children}
          </div>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
