const reasons = [
  {
    icon: "🏅",
    title: "Certified Curriculum",
    desc: "All programs are aligned with industry standards and recognized certifications.",
  },
  {
    icon: "🧑‍💻",
    title: "Practical Training",
    desc: "Hands-on lab sessions, live projects, and real-world case studies every day.",
  },
  {
    icon: "💰",
    title: "Affordable Fees",
    desc: "Quality education at accessible prices. No hidden costs, flexible payment options.",
  },
  {
    icon: "📅",
    title: "Flexible Batches",
    desc: "Morning, evening & weekend batches — perfect for students and working professionals.",
  },
  {
    icon: "🤝",
    title: "Placement Support",
    desc: "Resume building, interview coaching, and job placement assistance for every graduate.",
  },
  {
    icon: "🌟",
    title: "Expert Trainers",
    desc: "Learn from experienced professionals who bring real-world insights into every class.",
  },
  {
    icon: "📡",
    title: "Modern Infrastructure",
    desc: "State-of-the-art computer labs with the latest hardware and licensed software tools.",
  },
  {
    icon: "🎯",
    title: "Personalised Attention",
    desc: "Small batch sizes ensure every student gets personal guidance and focused learning.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-deep border-y border-cyan/[0.08] py-24 px-5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-cyan text-xs font-bold tracking-[3px] uppercase mb-3">
            Why Choose Us
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-black leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            What Sets Us{" "}
            <span className="text-gold italic">Apart</span>
          </h2>
          <p className="text-muted text-base max-w-xl mx-auto leading-relaxed">
            We don&apos;t just teach — we transform. Here&apos;s why thousands of
            students choose Anishaw Edu Mark.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group p-5 rounded-xl border border-white/[0.07] bg-card hover:border-cyan/25 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy/50 transition-all duration-300 text-center"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                {r.icon}
              </div>
              <h4 className="font-bold text-white text-sm mb-2">{r.title}</h4>
              <p className="text-muted text-xs leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonial-style banner */}
        <div className="mt-14 rounded-2xl border border-cyan/15 bg-gradient-to-r from-brand/10 via-card to-card p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="text-5xl flex-shrink-0">🌟</div>
          <div className="flex-1 text-center md:text-left">
            <p
              className="font-playfair text-xl md:text-2xl font-bold text-white italic leading-snug mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              &ldquo;Our mission is to make quality computer education accessible to
              every student, regardless of their background.&rdquo;
            </p>
            <p className="text-muted text-sm">
              — Anishaw Edu Mark Management Team
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
