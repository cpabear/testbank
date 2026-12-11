import { Link } from "react-router";

import type { Route } from "./+types/home";
import { listExams } from "~/data/exams";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CPA Bear Testbank" },
    {
      name: "description",
      content: "Practice questions for the CPA Exam, in an interface laid out like the exam's own.",
    },
  ];
}

export function loader() {
  return { groups: listExams() };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-medium text-[#043a4e]">CPA Bear Testbank</h1>
      <p className="mt-3 text-gray-700">
        Practice questions for the CPA Exam, in an interface laid out like the exam's own. A
        companion to the{" "}
        <a className="underline" href="https://book.cpabear.com/">
          CPA Bear textbook
        </a>
        .
      </p>
      {loaderData.groups.map((group) => (
        <section key={group.heading} className="mt-10">
          <h2 className="text-xl font-medium text-[#043a4e]">{group.heading}</h2>
          <ul className="mt-4 space-y-3">
            {group.exams.map((exam) => (
              <li key={exam.id}>
                <Link
                  to={`/exam/${exam.id}`}
                  className="flex items-baseline justify-between gap-6 border-l-4 border-[#d5440b] bg-white px-5 py-4 shadow-sm hover:bg-gray-50"
                >
                  <span>
                    <span className="block text-lg text-[#043a4e]">{exam.title}</span>
                    {exam.subtitle && (
                      <span className="block text-sm text-gray-700">{exam.subtitle}</span>
                    )}
                  </span>
                  <span className="shrink-0 text-sm text-gray-600">
                    {[
                      exam.testlets === 1 ? "1 testlet" : `${exam.testlets} testlets`,
                      exam.questions > 0 && `${exam.questions} questions`,
                      exam.simulations === 1 && "1 simulation",
                      exam.simulations > 1 && `${exam.simulations} simulations`,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-10 text-sm text-gray-500">
        An independent study tool. Not affiliated with or endorsed by the AICPA, NASBA or
        Prometric.
      </p>
    </main>
  );
}
