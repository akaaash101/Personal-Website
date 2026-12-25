import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GradeStack case study",
  description: "How GradeStack turns course data into grades, risk flags and a study plan using explicit rules.",
};

const flow = [
  ["React dashboard", "Asks for one student's dashboard"],
  ["Express API", "GET /api/analytics/dashboard"],
  ["Analytics service", "Loads data, then calls the engines"],
  ["Prisma and PostgreSQL", "Courses, assessments, sessions, goals"],
  ["Three engines", "Analytics, recommendations, study planner"],
];

export default function GradeStack() {
  return (
    <article className="max-w-prose space-y-8 py-10">
      <h1 className="text-3xl font-medium">GradeStack</h1>

      <section>
        <h2 className="mb-2 text-xl font-medium">The problem</h2>
        <p>
          Course marks arrive in pieces with different weights. It's hard to tell where you stand, what you need on the
          rest, and which course to work on first.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-medium">How it works</h2>
        <ol aria-label="Request flow" className="space-y-2">
          {flow.map(([name, detail], i) => (
            <li key={name}>
              {i > 0 && <span aria-hidden="true" className="block text-center text-muted">↓</span>}
              <div className="rounded border border-line bg-card px-4 py-2">
                <p className="font-medium">{name}</p>
                <p className="font-mono text-xs text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-medium">A technical decision</h2>
        <p>
          The math lives in engine classes that don't query the database. The service fetches a student's data and hands
          it over, so each rule can be read in one place. There's no LLM: recommendations come from thresholds and
          templates.
        </p>
      </section>

      <section>
        <h2 className="mb-2 text-xl font-medium">What I'd improve</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>The grade trend term is scaled so small that it doesn't change the projection.</li>
          <li>The risk score counts past and submitted assessments as due soon.</li>
          <li>The study planner calculates deadline urgency but doesn't use it.</li>
          <li>Tests for the engines, starting with known grades and expected results.</li>
        </ul>
      </section>

      <p>
        <a href="https://github.com/akaaash101/gradestack-ai" className="link">Read the code</a>
      </p>
    </article>
  );
}
