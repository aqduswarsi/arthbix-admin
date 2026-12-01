import { Link } from "react-router-dom";
import { Compass, HeartHandshake, Target } from "lucide-react";
import { brand } from "../../shared/data/mockData";

const values = [
  {
    icon: Target,
    title: "Skills first",
    text: "Every course is built around something you can actually do after finishing it.",
  },
  {
    icon: HeartHandshake,
    title: "Support that shows up",
    text: "Our mentors stay with you through chat and call, not just through recorded videos.",
  },
  {
    icon: Compass,
    title: "Grow with the community",
    text: "Share what you learn, refer friends and earn through our affiliate programme.",
  },
];

export default function About() {
  return (
    <>
      <section className="bg-brand-50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="text-sm font-medium text-brand-600">About us</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-ink md:text-4xl">
            {brand.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
            We help learners pick up practical, income-ready skills and turn
            them into a career or a business. Our courses are simple to follow,
            taught in Hindi and English, and backed by mentors who answer your
            questions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold text-ink">What we believe in</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-line bg-white px-6 py-10 text-center md:px-12">
          <h2 className="text-2xl font-semibold text-ink">
            Ready to start learning?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-body">
            Browse our courses and pick the one that fits your goals.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-block rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Explore courses
          </Link>
        </div>
      </section>
    </>
  );
}
