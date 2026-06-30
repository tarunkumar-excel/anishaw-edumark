export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20 pb-16 px-5">
      {/* Background layers */}
      <div className="absolute inset-0 bg-navy" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(26,79,214,0.30) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(0,212,255,0.13) 0%, transparent 60%), radial-gradient(ellipse 30% 30% at 15% 20%, rgba(245,200,66,0.08) 0%, transparent 60%)",
        }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-10 w-64 h-64 rounded-full opacity-10 animate-float"
        style={{
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-10 w-48 h-48 rounded-full opacity-10 animate-float-delay"
        style={{
          background: "radial-gradient(circle, #f5c842 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan/30 bg-cyan/10 text-cyan text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
          Certified Training Institute
        </div>

        {/* Headline */}
        <h1
          className="font-playfair text-5xl md:text-7xl font-black leading-[1.06] mb-6 animate-fade-up-delay-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Shape Your{" "}
          <span className="text-cyan italic">Future</span>
          <br />
          with{" "}
          <span
            className="text-gold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Expert
          </span>{" "}
          Guidance
        </h1>

        {/* Subheadline */}
        <p className="text-muted text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up-delay-2">
          Anishaw Edu Mark Sales &amp; Services — your trusted partner for
          professional computer education, skill development, and career-ready
          training programs.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center animate-fade-up-delay-3">
          <a
            href="#courses"
            className="px-8 py-3.5 rounded-xl bg-brand hover:bg-cyan hover:text-navy font-bold text-base tracking-wide transition-all duration-200 shadow-lg shadow-brand/30 hover:shadow-cyan/30 hover:-translate-y-0.5"
          >
            Explore Courses
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-xl border border-cyan/40 text-cyan hover:bg-cyan/10 font-bold text-base tracking-wide transition-all duration-200 hover:-translate-y-0.5"
          >
            Contact Us →
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto animate-fade-up-delay-4">
          {[
            { num: "10+", label: "Course Categories" },
            { num: "50+", label: "Programs Offered" },
            { num: "100%", label: "Career Focused" },
            { num: "✓", label: "Certified Trainers" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 p-4 rounded-xl border border-white/5 bg-white/[0.03]"
            >
              <span
                className="font-bebas text-3xl text-gold tracking-wide"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                {stat.num}
              </span>
              <span className="text-muted text-xs uppercase tracking-wider font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted/50">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-cyan/30 to-transparent" />
      </div>
    </section>
  );
}
