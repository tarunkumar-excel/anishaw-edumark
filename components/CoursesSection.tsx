import { courses } from "@/data/courses";
import CourseCard from "./CourseCard";

export default function CoursesSection() {
  return (
    <section id="courses" className="py-24 px-5 bg-navy">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-cyan text-xs font-bold tracking-[3px] uppercase mb-3">
            Our Programs
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-black leading-tight mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Courses We <span className="text-cyan italic">Offer</span>
          </h2>
          <p className="text-muted text-base leading-relaxed max-w-xl mx-auto">
            From beginner to advanced — explore our diverse range of programs
            designed for students, working professionals, and aspiring
            entrepreneurs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-3 items-center px-8 py-6 rounded-2xl border border-cyan/15 bg-card">
            <div className="text-left">
              <p className="font-semibold text-white mb-0.5">
                Not sure which course to pick?
              </p>
              <p className="text-muted text-sm">
                Talk to our counsellors for free guidance
              </p>
            </div>
            <a
              href="#contact"
              className="flex-shrink-0 px-6 py-2.5 rounded-xl bg-brand hover:bg-cyan hover:text-navy font-bold text-sm transition-all duration-200"
            >
              Get Free Counselling
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
