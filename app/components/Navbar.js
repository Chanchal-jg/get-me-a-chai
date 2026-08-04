"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setshowDropdown] = useState(false);

  return (
    <nav className="flex justify-between items-center gap-2 p-3 px-5 bg-gray-950 text-white flex-col md:flex-row">
      <Link href={"/"}>
        <div className="logo font-bold text-lg flex items-center justify-center gap-1">
          <img src="./image/tea.gif" width={33} alt="" />
          <span>GetMeAChai</span>
        </div>
      </Link>

      <div className="relative">
        {session && (
          <>
            <button
              onClick={() => setshowDropdown(!showDropdown)}
              onBlur={() =>
                setTimeout(() => {
                  setshowDropdown(false);
                }, 300)
              }
              id="dropdownHoverButton"
              data-dropdown-toggle="dropdownHover"
              data-dropdown-trigger="hover"
              className="inline-flex items-center justify-centerbg-gradient-to-r from-cyan-500 to-blue-500 bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2 text-center leading-5 rounded-lg overflow-hidden cursor-pointer"
              type="button"
            >
              Welcome {session.user.name}
              <svg
                className="w-4 h-4 ms-1.5 -me-0.5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </button>
            <div
              id="dropdownHover"
              className={`z-10 ${showDropdown ? "" : "hidden"} absolute top-[40px] left-[25px] bg-slate-700  rounded-base shadow-lg w-44`}
            >
              <ul
                className="p-2 text-sm text-body font-medium"
                aria-labelledby="dropdownHoverButton"
              >
                <li>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
                  >
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${session.user.username}`}
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
                  >
                    Your page
                  </Link>
                </li>

                <li
                  onClick={() => {
                    signOut({ callbackUrl: "/" });
                  }}
                >
                  <Link
                    href="/app"
                    className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded"
                  >
                    Sign out
                  </Link>
                </li>
              </ul>
            </div>
          </>
        )}

        {!session && (
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2 text-center leading-5 rounded-lg overflow-hidden cursor-pointer"
            >
              LogIn
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
