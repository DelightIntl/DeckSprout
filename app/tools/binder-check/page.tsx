import type { Metadata } from "next";
import { Quiz } from "./Quiz";

export const metadata: Metadata = {
  title: "Is their binder safe for school?",
  description:
    "Four questions, no signup. Find out whether your child's card binder is safe to take to school, and what to pull out of it first.",
};

export default function BinderCheckPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display max-w-[26ch] text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Is their binder safe to take to school?
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-soft">
        Four questions, about a minute. No signup, and we don&rsquo;t ask who you are or who
        your child is.
      </p>
      <Quiz />
    </div>
  );
}
