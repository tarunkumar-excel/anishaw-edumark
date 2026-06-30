import { Course } from "@/data/courses";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div
      className="relative rounded-2xl border border-white/[0.08] bg-card p-6 flex flex-col gap-4 group transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl overflow-hidden"
      style={
        {
          "--accent": course.accentColor,
          background: course.accentBg,
        } as React.CSSProperties
      }
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] opacity-80 group-hover:opacity-100 transition-opacity"
        style={{ background: course.accentColor }}
      />

      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${course.accentColor}08 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        {/* Icon + Tag row */}
        <div className="flex items-center justify-between mb-1">
          <span className="text-3xl">{course.icon}</span>
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
            style={{
              color: course.accentColor,
              borderColor: `${course.accentColor}40`,
              background: `${course.accentColor}12`,
            }}
          >
            {course.tag}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-playfair text-xl font-bold text-white leading-snug mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {course.title}
        </h3>

        {/* Duration */}
        {course.duration && (
          <div
            className="flex items-center gap-1.5 mt-2 text-xs font-semibold"
            style={{ color: course.accentColor }}
          >
            <span>⏱</span>
            <span>{course.duration}</span>
          </div>
        )}

        {/* Purpose */}
        {course.purpose && (
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <span>🎯</span>
            <span>Purpose: {course.purpose}</span>
          </div>
        )}

        {/* Focus */}
        <p className="text-muted text-[13px] leading-relaxed mt-3">
          {course.focus}
        </p>

        {/* Divider */}
        <div className="h-px bg-white/5 my-4" />

        {/* Examples */}
        <div className="flex flex-wrap gap-1.5">
          {course.examples.map((ex) => (
            <span
              key={ex}
              className="text-[11px] px-2.5 py-1 rounded-md border border-white/8 bg-white/[0.04] text-light/80 font-medium"
            >
              {ex}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
