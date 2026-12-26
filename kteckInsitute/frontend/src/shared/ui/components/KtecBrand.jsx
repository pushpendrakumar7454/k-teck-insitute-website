
const KtecBrand = () => {
  return (
    <div className="group relative w-full overflow-hidden bg-[#050505] py-2 sm:py-3 cursor-pointer">

      {/* VERY SUBTLE HOVER GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/[0.01] opacity-0 blur-[90px] transition-opacity duration-1000 group-hover:opacity-100" />

      {/* K-TEC OUTLINE TEXT */}
      <h2
        className="relative whitespace-nowrap text-center text-[19vw] font-black leading-none tracking-[-0.07em] text-transparent transition-all duration-[1500ms] ease-in-out group-hover:text-teal-400/[0.06] sm:text-[17vw] lg:text-[15vw]"
        style={{
          WebkitTextStroke: "1px rgba(45, 212, 191, 0.20)",
        }}
      >
        K-TEC
      </h2>

    </div>
  );
};

export default KtecBrand;
