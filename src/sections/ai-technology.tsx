import { Cpu, Network } from "lucide-react";
import { aiPractices, systemsPractices, toolGroups } from "@/content/ai";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

function PracticeList({
  icon,
  label,
  items,
}: {
  icon: React.ReactNode;
  label: string;
  items: Array<{ title: string; description: string }>;
}) {
  return (
    <div className="card h-full p-7 md:p-8">
      <p className="flex items-center gap-2.5 font-display text-lg font-semibold text-fg">
        <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
          {icon}
        </span>
        {label}
      </p>
      <ul className="mt-6 space-y-5">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm font-semibold text-fg">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AiTechnology() {
  return (
    <section id="ai-technology" className="py-10 md:py-14">
      <div className="container-x">
        <SectionHeading
          eyebrow="AI & Technology"
          title="Practical about AI. Fluent in systems."
          description="I'm not the person writing the model — I'm the person deciding where it belongs in the product, and making sure the surrounding systems actually support it."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <PracticeList
              icon={<Cpu className="size-4" />}
              label="Working with AI"
              items={aiPractices}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <PracticeList
              icon={<Network className="size-4" />}
              label="Systems & integration"
              items={systemsPractices}
            />
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-8">
          <div className="card p-7 md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              Day-to-day tools
            </p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {toolGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-sm font-semibold text-fg">{group.label}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span key={tool} className="chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
