import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center items-center flex-col text-white w-screen-[45vh] gap-4 py-12 px-4">
        <div className="flex justify-center items-center gap-3">
          <h1 className="text-3xl font-bold text-center">Get Me A Chai</h1>
          <span>
            <img src="./image/tea.gif" width={80} alt="" />
          </span>
        </div>
        <div className="flex text-center">
          A crowdfunding platform for creators. Get funded by your followers.
          Start now !!
        </div>
        <div className="flex gap-4">
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden cursor-pointer"
            >
              Start here
            </button>
          </Link>
          <Link href={"/about"}>
            <button
              type="button"
              className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-lg overflow-hidden cursor-pointer"
            >
              Read more
            </button>
          </Link>
        </div>
      </div>
      <div className="h-1 bg-white opacity-10"></div>
      <div className="container mx-auto text-white flex flex-col items-center justify-center gap-4 py-12">
        <h2 className="font-bold text-xl md:text-2xl text-center">
          Support Creators, One Chai at a Time ☕
        </h2>

        <div className="flex justify-center items-center gap-8 md:gap-20 mt-10 flex-col md:flex-row">
          <div className="text-white flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-slate-800 hover:border-cyan-500 hover:-translate-y-2 transition-all duration-300">
            <span className="w-20 h-20 rounded-full overflow-hidden">
              <img
                src="./image/man.gif"
                alt=""
                className="w-full h-full object-cover"
              />
            </span>

            <h3 className="font-bold">Create Your Profile</h3>

            <p className="text-[12px] text-slate-400 text-center">
              Set up your creator page and share it with your audience.
            </p>
          </div>

          <div className="text-white flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-slate-800 hover:border-yellow-500 hover:-translate-y-2 transition-all duration-300">
            <span className="w-20 h-20 rounded-full overflow-hidden">
              <img
                src="./image/coin.gif"
                alt=""
                className="w-full h-full object-cover"
              />
            </span>

            <h3 className="font-bold">Receive Donations</h3>

            <p className="text-[12px] text-slate-400 text-center">
              Accept secure chai donations and supporter messages.
            </p>
          </div>

          <div className="text-white flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-slate-800 hover:border-green-500 hover:-translate-y-2 transition-all duration-300">
            <span className="w-20 h-20 rounded-full overflow-hidden">
              <img
                src="./image/group.gif"
                alt=""
                className="w-full h-full object-cover"
              />
            </span>

            <h3 className="font-bold">Grow Your Community</h3>

            <p className="text-[12px] text-slate-400 text-center">
              Build stronger connections with the people who support you.
            </p>
          </div>
        </div>
      </div>
      <div className="h-1 bg-white opacity-10"></div>
      <div className="container mx-auto text-white flex flex-col items-center justify-center gap-6 py-12 px-4">
        <div className="text-center">
          <h2 className="font-bold text-xl md:text-2xl">Learn More About Us</h2>

          <p className="text-slate-400 text-sm mt-2">
            See how Get Me A Chai helps creators get support.
          </p>
        </div>

        <div className="w-full max-w-2xl rounded-xl overflow-hidden border border-slate-800 shadow-lg">
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/h4eUeGOAhV4"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </>
  );
}
