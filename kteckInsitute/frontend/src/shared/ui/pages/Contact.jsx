import MapSection from "../components/about/MapSection";
import KtecBrand from "../components/KtecBrand";

const contactDetails = [
  {
    number: "01",
    title: "Email Us",
    value: "your-email@example.com",
    link: "mailto:your-email@example.com",
  },
  {
    number: "02",
    title: "Call Us",
    value: "Add your contact number",
    link: "#",
  },
  {
    number: "03",
    title: "Visit Us",
    value: "Add your institute address",
    link: "#",
  },
];

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your backend or email service here.
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] px-5 py-14 sm:px-7 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-teal-400/[0.025] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-px w-7 bg-teal-400" />
            <span className="text-[10px] font-semibold tracking-[2.5px] text-teal-300">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-[30px] font-medium leading-tight tracking-tight text-white sm:text-[36px]">
            Let's Start a
            <span className="text-teal-400"> Conversation.</span>
          </h2>

          <p className="mt-3 max-w-lg text-[13px] leading-7 text-gray-500 sm:text-sm">
            Have a question about our courses or learning programs?
            Send us a message. We would love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Contact Information */}
          <div className="rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 sm:p-7">
            <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
              CONTACT INFORMATION
            </span>

            <h3 className="mt-3 text-[21px] font-medium text-white">
              We'd love to hear from you.
            </h3>

            <p className="mt-2 text-[13px] leading-6 text-gray-500">
              Reach out to us through any of the following
              contact details.
            </p>

            <div className="mt-8 space-y-6">
              {contactDetails.map((item) => (
                <div key={item.number} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-400/15 bg-teal-400/[0.06] text-[11px] font-medium text-teal-400">
                    {item.number}
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-[14px] font-medium text-white">
                      {item.title}
                    </h4>

                    <a
                      href={item.link}
                      className="mt-1 block break-words text-[12px] text-gray-500 transition-colors duration-300 hover:text-teal-300"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 border-t border-white/[0.08] pt-6">
              <p className="text-[12px] text-gray-500">
                K-TEC Institute
              </p>

              <p className="mt-1 text-[13px] font-medium text-white">
                Learn. Build. Grow.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-white/[0.08] bg-[#090c0c] p-5 sm:p-7">
            <span className="text-[10px] font-semibold tracking-[2px] text-teal-300">
              SEND A MESSAGE
            </span>

            <h3 className="mt-3 text-[21px] font-medium text-white">
              Get in touch with us.
            </h3>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[12px] text-gray-400">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-lg border border-white/[0.09] bg-[#050707] px-4 py-3 text-[13px] text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-teal-400/50 focus:shadow-[0_0_12px_rgba(20,184,166,0.06)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[12px] text-gray-400">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-lg border border-white/[0.09] bg-[#050707] px-4 py-3 text-[13px] text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-teal-400/50 focus:shadow-[0_0_12px_rgba(20,184,166,0.06)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[12px] text-gray-400">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  required
                  className="w-full rounded-lg border border-white/[0.09] bg-[#050707] px-4 py-3 text-[13px] text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-teal-400/50 focus:shadow-[0_0_12px_rgba(20,184,166,0.06)]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[12px] text-gray-400">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-lg border border-white/[0.09] bg-[#050707] px-4 py-3 text-[13px] text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-teal-400/50 focus:shadow-[0_0_12px_rgba(20,184,166,0.06)]"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-lg border border-teal-400/30 bg-teal-400/10 px-5 py-3 text-[12px] font-medium text-teal-300 transition-all duration-300 hover:border-teal-400/60 hover:bg-teal-400/15 hover:shadow-[0_0_16px_rgba(20,184,166,0.10)]"
              >
                Send Message

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

            </form>
          </div>
        </div>
      </div>
      <MapSection/>
      <KtecBrand/>
    </section>
  );
};

export default Contact;
