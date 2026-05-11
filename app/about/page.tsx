import type { Metadata } from "next";
import { Telescope, Heart, Hammer, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { FinalCTA } from "@/components/sections/final-cta";
import { SectionWrapper, SectionHeading } from "@/components/ui/section-wrapper";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mango Stack AI is a senior technology partner — engineers, designers, AI specialists, and DevOps practitioners helping ambitious teams ship and operate modern software.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Senior by default",
    description:
      "We staff every engagement with operators who have shipped real products. No padding, no learning on your time.",
    icon: Hammer,
  },
  {
    title: "Outcome over output",
    description:
      "We measure ourselves on the metric you care about — revenue, latency, deflection — not story points closed.",
    icon: Telescope,
  },
  {
    title: "Calm and direct",
    description:
      "Predictable rhythm, clear trade-offs, honest risk talk. No surprises, no theatre.",
    icon: Heart,
  },
  {
    title: "AI as leverage",
    description:
      "We build with AI where it pays off and skip it where it doesn't. Always pragmatic, never hype-driven.",
    icon: Sparkles,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            A senior technology partner —
            <br className="hidden md:block" /> built to be in it for the long run.
          </>
        }
        description="We started Mango Stack AI to be the partner we wished we had when we were running engineering teams ourselves: senior, calm, accountable, and quietly excellent."
      />

      <SectionWrapper padding="md">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-widest text-brand">
              Our story
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Built by engineers, for ambitious teams.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted md:col-span-7">
            <p>
              Mango Stack AI started inside startup and enterprise engineering teams.
              We watched bright founders waste runway on the wrong agencies, and
              capable teams stall because they couldn't hire fast enough to keep
              shipping.
            </p>
            <p>
              So we built the partner we wanted to hire — senior-only squads, calm
              cadence, full ownership of outcomes, and an honest opinion when one is
              needed. Our clients now span fintech, SaaS, retail, healthcare, and
              education across four continents.
            </p>
            <p className="text-foreground/90">
              The mandate is simple: be the team that founders and engineering
              leaders trust to operate seriously — without losing the startup pace
              that made them fast in the first place.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper padding="md">
        <div className="grid gap-6 md:grid-cols-3">
          <ValueCard
            label="Mission"
            title="Make serious technology accessible to ambitious teams."
            description="Senior product engineering, AI, and infrastructure delivered with the rigour of an enterprise team and the pace of a startup."
          />
          <ValueCard
            label="Vision"
            title="The default technology partner for global, AI-native operators."
            description="A long-term home for engineers and clients alike — where the bar is high, the work compounds, and the relationships outlast individual projects."
          />
          <ValueCard
            label="Operating principle"
            title="Predictable rhythm. Honest trade-offs. Real ownership."
            description="We optimise for trust over volume. Every engagement leaves the client with a better team, a better system, and clearer next steps."
          />
        </div>
      </SectionWrapper>

      <SectionWrapper padding="lg">
        <SectionHeading
          eyebrow="How we operate"
          title="The principles that shape every engagement."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
          {principles.map((p) => (
            <div
              key={p.title}
              className="bg-background p-8 transition-colors duration-300 hover:bg-elevated"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-elevated text-brand">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper padding="md">
        <div className="surface-card overflow-hidden p-10 md:p-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-xs font-medium uppercase tracking-widest text-brand">
                Future vision
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Where we're heading.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-muted md:col-span-7">
              <p>
                Over the next few years, the difference between great teams and the
                rest will not be access to AI — it will be the discipline to apply it
                where it pays off, and the engineering hygiene to operate it safely.
              </p>
              <p>
                Mango Stack AI is building toward exactly that — a partner that
                helps you adopt AI without losing the basics: reliability,
                observability, security, and code your future team can keep maintaining.
              </p>
              <p className="text-foreground/90">
                If that sounds like the partner you've been looking for, we should talk.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <FinalCTA
        title="Let's build the next chapter together."
        description="Whether you're starting from scratch or scaling what already exists, our team is ready to plug in."
      />
    </>
  );
}

function ValueCard({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="surface-card p-8">
      <p className="text-xs font-medium uppercase tracking-widest text-brand">
        {label}
      </p>
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>
    </div>
  );
}
