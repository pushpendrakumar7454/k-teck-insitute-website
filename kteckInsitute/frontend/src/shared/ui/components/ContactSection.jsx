
import React, { useState } from "react";

const ContactSection = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted");
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#050707] px-5 py-14 md:px-10 md:py-16 lg:px-16">

      {/* Teal Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[350px] w-[500px] -translate-y-1/2 rounded-full bg-teal-400/[0.05] blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">

        {/* Left Content */}
        <div className="max-w-lg">

          <p className="mb-3 text-[11px] font-medium tracking-[2.5px] text-teal-400">
            CONTACT US
          </p>

          <h2 className="text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl md:text-[52px]">
            We're Here to Help You Grow
          </h2>

          <p className="mt-4 max-w-md text-sm leading-6 text-gray-400 sm:text-[15px]">
            We're here to help. Whether you have a question about our
            courses, need help with your account, or want to share
            feedback, our team is ready to assist you.
          </p>

          <div className="mt-6 h-[2px] w-12 rounded-full bg-teal-400/70 shadow-[0_0_8px_rgba(45,212,191,0.15)]" />

        </div>

        {/* Right Form */}
        <div className="w-full rounded-[22px] border border-white/[0.10] bg-[#111817]/80 p-5 shadow-[0_0_25px_rgba(0,181,160,0.07)] sm:p-7 md:p-8">

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name and Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-1.5 block text-xs text-gray-400">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#1c2423] px-3.5 py-3 text-[13px] text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-teal-400/40 focus:shadow-[0_0_10px_rgba(45,212,191,0.07)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-gray-400">
                  Phone number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#1c2423] px-3.5 py-3 text-[13px] text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-teal-400/40 focus:shadow-[0_0_10px_rgba(45,212,191,0.07)]"
                />
              </div>

            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-xs text-gray-400">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full rounded-lg border border-white/10 bg-[#1c2423] px-3.5 py-3 text-[13px] text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-teal-400/40 focus:shadow-[0_0_10px_rgba(45,212,191,0.07)]"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-1.5 block text-xs text-gray-400">
                How can we help you?
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message..."
                maxLength={120}
                required
                rows={4}
                className="w-full resize-none rounded-lg border border-white/10 bg-[#1c2423] px-3.5 py-3 text-[13px] leading-6 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-teal-400/40 focus:shadow-[0_0_10px_rgba(45,212,191,0.07)]"
              />

              <div className="mt-1 text-right text-[11px] text-gray-500">
                {message.length}/120
              </div>
            </div>

            {/* Small Submit Button */}
            <div className="flex justify-end pt-0.5">

              <button
                type="submit"
                className="group flex items-center gap-2 rounded-full bg-teal-400 px-4 py-2 text-[12px] font-medium text-[#04110f] transition-all duration-300 hover:bg-teal-300 hover:shadow-[0_0_14px_rgba(45,212,191,0.15)]"
              >
                Send message

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#050707]/15 text-base transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </button>

            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
