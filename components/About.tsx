const features = [
  {
    icon: "🏆",
    title: "Certified Programs",
    desc: "Industry-recognized certifications accepted nationwide",
  },
  {
    icon: "💻",
    title: "Modern Labs",
    desc: "Hands-on practical training with latest hardware & software",
  },
  {
    icon: "👨‍🏫",
    title: "Expert Faculty",
    desc: "Experienced professionals with real-world industry insight",
  },
  {
    icon: "📈",
    title: "Placement Support",
    desc: "Resume building, mock interviews & job placement assistance",
  },
];

const highlights = [
  { icon: "🖥️", label: "Computer Education", sub: "Practical & Professional" },
  { icon: "🎯", label: "Career Ready", sub: "Job-Focused Training" },
  { icon: "📜", label: "Certified", sub: "Nationally Recognized" },
];

export default function About() {
  return (
    <section id="about" className="bg-deep border-y border-cyan/[0.08] py-24 px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text Side */}
        <div>
          <p className="text-cyan text-xs font-bold tracking-[3px] uppercase mb-3">
            About the Institute
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-black leading-tight mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Empowering Learners{" "}
            <span className="text-cyan italic">Since Day One</span>
          </h2>
          <p className="text-muted text-base leading-relaxed mb-4">
            Anishaw Edu Mark Sales &amp; Services is a leading computer education
            and training center dedicated to providing quality, affordable, and
            career-oriented learning experiences.
          </p>
          <p className="text-muted text-base leading-relaxed mb-8">
            Our expert trainers, hands-on labs, and industry-aligned curriculum
            ensure that every student gains real-world skills and the confidence
            to succeed in today&apos;s competitive job market.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-3 p-4 rounded-xl border border-cyan/10 bg-cyan/[0.04] hover:border-cyan/25 transition-colors"
              >
                <span className="text-xl mt-0.5 flex-shrink-0">{f.icon}</span>
                <div>
                  <p className="font-semibold text-sm text-white mb-0.5">
                    {f.title}
                  </p>
                  <p className="text-muted text-xs leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Side */}
        <div className="relative h-[380px] hidden md:block">
          {/* Main card */}
          <div className="absolute top-0 left-0 w-52 h-52 rounded-2xl border border-cyan/15 bg-card flex flex-col items-center justify-center gap-2 shadow-xl shadow-navy/50 animate-float">
            <span className="text-4xl">🖥️</span>
            <span className="text-cyan font-bold text-sm">
              Computer Education
            </span>
            <span className="text-muted text-xs">Practical &amp; Professional</span>
          </div>
          {/* Second card */}
          <div className="absolute bottom-0 right-0 w-44 h-44 rounded-2xl border border-gold/20 bg-card flex flex-col items-center justify-center gap-2 shadow-xl shadow-navy/50 animate-float-delay">
            <span className="text-3xl">🎯</span>
            <span className="text-gold font-bold text-sm">Career Ready</span>
          </div>
          {/* Third card */}
          <div className="absolute bottom-12 left-20 w-36 h-36 rounded-2xl border border-white/10 bg-card flex flex-col items-center justify-center gap-1.5 shadow-xl shadow-navy/50 animate-float-delay2">
            <span className="text-2xl">📜</span>
            <span className="text-white font-semibold text-sm">Certified</span>
            <span className="text-muted text-[11px]">Recognized</span>
          </div>
          {/* Connecting lines decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-dashed border-cyan/10 animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-dashed border-cyan/5 animate-[spin_30s_linear_infinite_reverse]" />
        </div>
      </div>
    </section>
  );
}
