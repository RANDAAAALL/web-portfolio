import { techStack } from "@/lib/values/tech-stack";
import type { LucideIcon } from "lucide-react";

function StackIcon({ icon: Icon }: { icon: LucideIcon | { path: string; viewBox?: string } }) {
  const size = 16;
  if (!("path" in Icon)) return <Icon size={size} aria-hidden="true" />;

  return (
    <svg width={size} height={size} viewBox={Icon.viewBox ?? "0 0 24 24"} fill="currentColor" aria-hidden="true">
      <path d={Icon.path} />
    </svg>
  );
}

export default function TechStackContainer() {
  return (
    <section aria-labelledby="page-title">
      {Object.entries(techStack).map(([category, technologies]) => (
        <section key={category} className="stack-group spotlight-entry" aria-label={category}>
          <h3 className="group-label">{category.toLowerCase()}</h3>
          <div className="stack-grid">
            {technologies.map(({ name, description, icon }) => (
              <div key={name} className="stack-item">
                <StackIcon icon={icon} />
                <div>
                  <h4 className="item-title">{name}</h4>
                  <p className="item-meta">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <aside className="closing-note">
        <h3>Always Learning</h3>
        <p>
          Technology evolves rapidly, and I&rsquo;m committed to continuous learning. I regularly explore new
          frameworks, languages, and tools to stay current with industry trends and best practices. Currently diving
          deep into systems programming and exploring the intersection of web development and machine learning.
        </p>
      </aside>
    </section>
  );
}
