
import React, { useEffect, useRef } from "react";

const impactCards = [
  {
    image: "/impact-campus.jpg",
    number: "01",
    category: "BEYOND CLASSROOMS",
    title: "Learning Beyond Boundaries",
    description:
      "Real learning begins when knowledge meets experience. We encourage students to explore, participate and discover new possibilities.",
  },
  {
    image: "/impact-seminar.jpg",
    number: "02",
    category: "KNOWLEDGE & GROWTH",
    title: "Ideas That Inspire Growth",
    description:
      "Every interaction brings a new perspective. We create opportunities to learn from experiences and develop a stronger understanding.",
  },
  {
    image: "/impact-meetup.jpg",
    number: "03",
    category: "PEOPLE & CONNECTIONS",
    title: "Building Meaningful Connections",
    description:
      "Great journeys are built together. Students connect, exchange ideas and become part of a supportive learning community.",
  },
  {
    image: "/impact-batch.jpg",
    number: "04",
    category: "OUR JOURNEY",
    title: "Every Step Creates A Story",
    description:
      "From first lessons to proud achievements, every moment becomes a part of the learning journey at K-TEC Institute.",
  },
];

const ImpactSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".impact-item");

    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("impact-show");
          } else {
            entry.target.classList.remove("impact-show");
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#050707] py-16 md:py-20"
    >
      {/* Teal Green Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/[0.08] blur-[120px]" />

      <div className="pointer-events-none absolute left-1/2 top-0 h-[220px] w-[550px] -translate-x-1/2 rounded-full bg-teal-500/[0.05] blur-[100px]" />

      <div className="pointer-events-none absolute bottom-[-100px] left-1/2 h-[200px] w-[650px] -translate-x-1/2 rounded-full bg-teal-400/[0.06] blur-[100px]" />

      {/* Cards */}
      <div className="impact-scroll relative w-full overflow-x-auto">
        <div className="flex min-w-max items-start gap-5 px-5 md:gap-7 md:px-10 lg:px-16">

          {impactCards.map((card, index) => (
            <article
              key={card.number}
              tabIndex={0}
              style={{
                marginTop: index % 2 === 0 ? "0px" : "58px",
                transitionDelay: `${index * 130}ms`,
              }}
              className="impact-item group relative h-[360px] w-[285px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-teal-400/15 bg-[#101818] shadow-[0_0_20px_rgba(0,181,160,0.09)] transition-shadow duration-500 hover:shadow-[0_0_28px_rgba(0,181,160,0.16)] focus:shadow-[0_0_28px_rgba(0,181,160,0.16)] outline-none sm:h-[400px] sm:w-[320px] md:h-[430px] md:w-[350px]"
            >

              {/* Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus:scale-105"
              />

              {/* Image Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Arrow */}
              <div className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/80 text-xl text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#087F73] group-focus:rotate-45 group-focus:bg-[#087F73]">
                ↗
              </div>

              {/* Hover Text */}
              <div
                className="absolute bottom-0 left-0 z-10 w-full bg-gradient-to-t from-black/65 via-black/30 to-transparent p-5 translate-y-5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 sm:p-6"
              >
                <p className="mb-2 text-[10px] tracking-[2px] text-[#69DCCB]">
                  {card.category}
                </p>

                <h3
                  className="mb-2 text-xl font-normal leading-snug text-white sm:text-2xl"
                  style={{
                    textShadow: "0 1px 6px rgba(0,0,0,0.4)",
                  }}
                >
                  {card.title}
                </h3>

                <p
                  className="text-[13px] leading-relaxed text-white/90 sm:text-sm"
                  style={{
                    textShadow: "0 1px 5px rgba(0,0,0,0.35)",
                  }}
                >
                  {card.description}
                </p>

                <div className="mt-4 h-[2px] w-9 rounded-full bg-[#20B5A2] shadow-[0_0_6px_rgba(32,181,162,0.25)]" />
              </div>
            </article>
          ))}

        </div>
      </div>

      <style>{`
        .impact-item {
          opacity: 0;
          transform: translateY(50px) scale(0.97);
          transition:
            opacity 800ms ease,
            transform 800ms cubic-bezier(0.2, 0.7, 0.2, 1),
            box-shadow 500ms ease;
        }

        .impact-item.impact-show {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .impact-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
          scroll-behavior: smooth;
        }

        .impact-scroll::-webkit-scrollbar {
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .impact-item {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default ImpactSection;
