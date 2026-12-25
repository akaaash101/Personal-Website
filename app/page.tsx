import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import RuleCard from "@/components/RuleCard";
import Section from "@/components/Section";
import { certifications, education, experience, projects, site, skills } from "@/content";

export default function Home() {
  return (
    <>
      <div className="grid items-center gap-10 py-12 md:grid-cols-2">
        <div>
          <p className="mb-3 text-muted">{site.name}</p>
          <h1 className="text-4xl font-medium leading-tight">{site.headline}</h1>
          <p className="mt-4 text-muted">{site.intro}</p>
          <a href="#projects" className="mt-6 inline-block rounded bg-accent px-5 py-2.5 text-on-accent">
            See projects
          </a>
        </div>
        <RuleCard />
      </div>

      <Section id="projects" title="Projects">
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className={`rounded-lg border border-line bg-card p-5 ${p.featured ? "md:col-span-2" : ""}`}>
              <h3 className={p.featured ? "text-2xl font-medium" : "text-lg font-medium"}>{p.name}</h3>
              <p className="mt-2 max-w-prose">{p.summary}</p>
              <p className="mt-3 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
              {p.links.length > 0 && (
                <p className="mt-3 flex gap-4">
                  {p.links.map((l) => (
                    <Link key={l.href} href={l.href} className="link" aria-label={`${p.name}: ${l.label}`}>
                      {l.label}
                    </Link>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="space-y-6">
          {experience.map((e) => (
            <li key={`${e.org}-${e.role}`} className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-4">
              <p className="font-mono text-sm text-muted">{e.dates}</p>
              <div>
                <h3 className="font-medium">{e.role}</h3>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="mt-1">{e.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills and certifications">
        <dl className="space-y-3">
          {skills.map((s) => (
            <div key={s.group} className="grid md:grid-cols-[10rem_1fr] md:gap-4">
              <dt className="text-muted">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-6 space-y-2">
          {certifications.map((c) => (
            <li key={c.name}>
              {c.name}
              {c.verify && (
                <>
                  {" "}
                  <a href={c.verify} className="link" aria-label={`Verify ${c.name}`}>Verify</a>
                </>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <ul className="space-y-4">
          {education.map((e) => (
            <li key={e.school}>
              <h3 className="font-medium">{e.school}</h3>
              <p>{e.program}</p>
              <p className="font-mono text-sm text-muted">{e.dates}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <CopyEmail email={site.email} />
        <p className="mt-4 flex gap-4">
          <a href={site.linkedin} className="link">LinkedIn</a>
          <a href={site.github} className="link">GitHub</a>
        </p>
      </Section>
    </>
  );
}
