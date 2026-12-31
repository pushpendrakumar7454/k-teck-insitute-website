
const MapSection = () => {
  const latitude = 28.6453411;
  const longitude = 77.3749528;

  const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=17&hl=en&output=embed`;

  const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <section className="bg-[#050505] px-5 pb-16 sm:px-7 sm:pb-20 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="mb-1">
          <div className="mb-3 flex items-center gap-1">
            <span className="h-px w-7 bg-teal-400" />

            <span className="text-[10px] font-semibold text-teal-300">
              FIND OUR LOCATION
            </span>
          </div>

          <h3 className="text-[24px] mt-8 font-medium text-white sm:text-[28px]">
            Visit <span className="text-teal-400">K-TEC Institute.</span>
          </h3>

          <p className=" text-[13px] leading-6 text-gray-500">
            Find us on the map and plan your visit.
          </p>
        </div>

        {/* Map Container */}
        <div className="group overflow-hidden rounded-xl border border-white/[0.09] bg-[#090c0c] p-2 transition-all duration-300 hover:border-teal-400/25 hover:shadow-[0_0_24px_rgba(20,184,166,0.07)]">

          <iframe
            title="K-TEC Institute Location"
            src={mapUrl}
            className="h-[350px] w-full rounded-lg border-0 sm:h-[440px] lg:h-[520px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

        </div>

        {/* Location Details */}
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h4 className="text-[14px] font-medium text-white">
              K-TEC Institute of Multimedia
            </h4>

            <p className="mt-1 text-[12px] text-gray-500">
              Location coordinates: 28.6453411, 77.3749528
            </p>
          </div>

          <a
            href={directionUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-teal-400/30 bg-teal-400/10 px-5 py-3 text-[12px] font-medium text-teal-300 transition-all duration-300 hover:border-teal-400/60 hover:bg-teal-400/15 hover:shadow-[0_0_16px_rgba(20,184,166,0.10)]"
          >
            Get Directions
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default MapSection;
