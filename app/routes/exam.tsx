import { data } from "react-router";

import type { Route } from "./+types/exam";
import { getExam } from "~/data/exams";
import { ExamShell } from "~/exam/ExamShell";

export function loader({ params }: Route.LoaderArgs) {
  const exam = getExam(params.examId);
  if (!exam) throw data("Practice test not found", { status: 404 });
  return { exam };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: loaderData ? `${loaderData.exam.title} | CPA Bear Testbank` : "CPA Bear Testbank" }];
}

export default function ExamRoute({ loaderData }: Route.ComponentProps) {
  return <ExamShell key={loaderData.exam.id} exam={loaderData.exam} />;
}
