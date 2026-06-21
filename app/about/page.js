import Link from "next/link";
import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">About Get Me A Chai ☕</h1>
          <p className="text-xl text-slate-100 max-w-3xl mx-auto">
            A simple platform that helps creators receive support from their
            community, one cup of chai at a time.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
          <p className="text-slate-400 text-lg leading-8">
            Get Me A Chai empowers developers, designers, writers, artists,
            educators, and content creators by providing an easy way for their
            supporters to contribute. Every donation is a small gesture that
            motivates creators to keep building and sharing amazing work.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-900 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Get Me A Chai?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
              <div className="text-4xl mb-4">☕</div>
              <h3 className="text-xl font-semibold mb-2">
                Simple Donations
              </h3>
              <p className="text-slate-400">
                Support your favorite creators instantly without complicated
                subscriptions.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">
                Secure Payments
              </h3>
              <p className="text-slate-400">
                Payments are processed securely through Razorpay, ensuring safe
                transactions.
              </p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
              <div className="text-4xl mb-4">💙</div>
              <h3 className="text-xl font-semibold mb-2">
                Community Support
              </h3>
              <p className="text-slate-400">
                Fans can leave encouraging messages while supporting creators
                they love.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Built With
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Next.js",
            "React",
            "Tailwind CSS",
            "NextAuth",
            "MongoDB",
            "Razorpay",
          ].map((tech) => (
            <span
              key={tech}
              className="bg-slate-800 px-5 py-2 rounded-full border border-slate-700 hover:bg-cyan-600 transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Brew Creativity, One Chai at a Time ☕
          </h2>
          <p className="text-slate-100 text-lg mb-8">
            Join thousands of creators and supporters building a stronger
            creative community together.
          </p>
          <Link href={"/login"}>
          <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-slate-200 transition">
            Start Supporting
          </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;

export const metadata = {
  title:"About-Get Me A Chai",
}