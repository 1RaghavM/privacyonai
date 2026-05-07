import Link from "next/link";
import Hero from "./components/Hero";
import ProgressBar from "./components/ProgressBar";
import ScrollReveal from "./components/ScrollReveal";
import StatCounter from "./components/StatCounter";
import DataPipeline from "./components/DataPipeline";

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-cyan">
        {text}
      </span>
      <div className="flex-1 h-px bg-gradient-to-r from-cyan/20 to-transparent" />
    </div>
  );
}

function PullQuote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution?: string;
}) {
  return (
    <div className="my-16 md:my-20 relative">
      <div className="absolute -left-4 md:-left-8 top-0 text-6xl md:text-8xl font-serif text-cyan/10 select-none leading-none">
        &ldquo;
      </div>
      <blockquote className="border-l-0 pl-0 ml-4 md:ml-8 text-2xl md:text-3xl font-serif leading-snug text-text-primary not-italic">
        {children}
      </blockquote>
      {attribution && (
        <p className="ml-4 md:ml-8 mt-4 font-mono text-xs text-text-muted tracking-wider uppercase">
          &mdash; {attribution}
        </p>
      )}
    </div>
  );
}

function SourceCard({
  name,
  title,
  credential,
  color = "cyan",
}: {
  name: string;
  title: string;
  credential: string;
  color?: string;
}) {
  const colorClasses = {
    cyan: "border-cyan/20 hover:border-cyan/40",
    red: "border-red/20 hover:border-red/40",
    amber: "border-amber/20 hover:border-amber/40",
  };

  return (
    <div
      className={`gradient-border p-6 transition-all duration-300 hover:bg-bg-card-hover ${colorClasses[color as keyof typeof colorClasses] ?? colorClasses.cyan}`}
    >
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted mb-2">
        Expert Source
      </p>
      <p className="font-serif text-lg font-semibold text-text-primary">
        {name}
      </p>
      <p className="text-sm text-cyan mt-1">{title}</p>
      <p className="text-xs text-text-secondary mt-2 leading-relaxed">
        {credential}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ProgressBar />
      <div className="noise-overlay" />

      <Hero />

      {/* ─── THE QUESTION ─── */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="The Question" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-8">
              How does user data actually get used to train AI
              models&mdash;and why does almost nobody know?
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              When someone taps &ldquo;I agree&rdquo; on a privacy policy, they
              are not thinking about AI. They are thinking about getting into
              the app. But that single tap is often the moment a person&apos;s
              messages, photos, searches, and typing patterns enter the training
              pipeline of some model they will never see.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="gradient-border p-6 mt-8">
              <p className="font-mono text-xs text-cyan mb-2 tracking-wider uppercase">
                Personal Stake
              </p>
              <p className="text-text-secondary leading-relaxed">
                I care about this for two reasons. I am a consumer. I have been
                feeding Google, Instagram, and ChatGPT data since I first went
                online. I also run{" "}
                <span className="text-amber font-semibold">DormDish</span>, an
                AI meal planning app with around a thousand users at Rutgers.
                Every day I see what it means to hold user data from the other
                side of the screen.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── THE KNOWLEDGE GAP ─── */}
      <section className="relative py-24 md:py-32 bg-bg-surface/50">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="The Knowledge Gap" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-text-secondary text-lg leading-relaxed max-w-3xl mb-16">
              Pew Research has been tracking American attitudes toward technology
              for two decades. A majority of adults say they have little or no
              understanding of what companies do with their data, and around
              eight in ten say they feel they have little control over it.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            <ScrollReveal delay={0}>
              <StatCounter
                value={80}
                label="feel they have little or no control"
                sublabel="Pew Research, 2019"
              />
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <StatCounter
                value={63}
                label="say they understand very little"
                sublabel="about what companies do with their data"
              />
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <StatCounter
                value={97}
                suffix="%"
                label="accept privacy policies without reading"
                sublabel="Deloitte Consumer Survey"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary leading-relaxed max-w-3xl mt-16 mx-auto text-center">
              This is not because users are lazy. Privacy policies are written to
              be scanned, not read. The average policy runs thousands of words of
              dense legal language that almost nobody sits down with. People skim
              a few lines, find the agree button, and move on.{" "}
              <span className="text-text-primary font-semibold">
                The companies know this. The dense format is a feature, not a
                bug. The consequences happen somewhere downstream, out of view.
              </span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── SURVEILLANCE CAPITALISM ─── */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="Surveillance Capitalism" />
          </ScrollReveal>

          <div className="max-w-3xl">
            <ScrollReveal delay={0.1}>
              <SourceCard
                name="Shoshana Zuboff"
                title="The Age of Surveillance Capitalism (2019)"
                credential="Harvard Business School professor who spent decades studying how digital platforms reshape power"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2}>
            <PullQuote attribution="Zuboff's central argument">
              The data no longer serves you. It{" "}
              <span className="text-cyan">predicts you</span>,{" "}
              <span className="text-amber">shapes you</span>, and{" "}
              <span className="text-red">monetizes</span> that prediction.
            </PullQuote>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-text-secondary text-lg leading-relaxed max-w-3xl mb-8">
              Clicks, hesitations, voice inflections&mdash;all of it gets
              harvested, converted into behavioral data, and fed into prediction
              products. These are the models and services companies build to
              forecast what a user will do next, then sell that forecast to
              advertisers, insurers, or political campaigns.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="gradient-border p-6 max-w-3xl">
              <p className="font-mono text-xs text-red mb-2 tracking-wider uppercase">
                How It Works: Meta&apos;s Ad System
              </p>
              <p className="text-text-secondary leading-relaxed">
                The platform takes everything it knows about a user, builds a
                profile predicting which ads they will click, and auctions that
                prediction to advertisers in real time.{" "}
                <span className="text-text-primary font-semibold">
                  The user is the input. The advertiser is the customer.
                </span>
              </p>
            </div>
          </ScrollReveal>

          {/* Data Pipeline Visualization */}
          <ScrollReveal delay={0.1}>
            <div className="mt-20">
              <p className="font-mono text-xs text-text-muted tracking-wider uppercase text-center mb-10">
                The Data Pipeline
              </p>
              <DataPipeline />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── THE EXTRACTION INDUSTRY ─── */}
      <section className="relative py-24 md:py-32 bg-bg-surface/50">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="The Extraction Industry" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <SourceCard
              name="Kate Crawford"
              title="Atlas of AI (2021)"
              credential="Senior researcher at Microsoft Research and co-founder of NYU's AI Now Institute"
              color="amber"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mt-10 mb-6">
              AI is not some abstract thing floating in a cloud. It is built on
              physical infrastructure, human labor, and massive scraped datasets.
              The models people use every day were trained on text and images
              pulled from the open internet, usually without the consent of the
              people who made that content.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <PullQuote attribution="Kate Crawford">
              Crawford calls AI an{" "}
              <span className="text-amber">extraction industry</span>. A mining
              company at least announces what it is digging for.
            </PullQuote>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── CONTEXTUAL INTEGRITY ─── */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="Contextual Integrity" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <SourceCard
              name="Helen Nissenbaum"
              title="Privacy in Context (2010)"
              credential="Cornell Tech professor whose work shaped academic theory and federal data frameworks"
              color="cyan"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mt-10 mb-8">
              Privacy violations happen when information flows outside the
              context where it was originally shared. When you type something
              into a search bar, you expect it to stay between you and the search
              engine. The problem with modern data practices is that information
              gets pulled from its original context and pushed into a new
              one&mdash;like training a large language model&mdash;without the
              user having any say.
            </p>
          </ScrollReveal>

          {/* Context violation visual */}
          <ScrollReveal delay={0.2}>
            <div className="my-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="gradient-border p-5 text-center">
                <div className="text-3xl mb-3">🔍</div>
                <p className="font-mono text-[10px] text-cyan tracking-wider uppercase mb-2">
                  Original Context
                </p>
                <p className="text-sm text-text-secondary">
                  You search for &ldquo;headache remedies&rdquo; on Google
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="font-mono text-xs text-red">
                  <span className="hidden md:inline">&rarr; VIOLATION &rarr;</span>
                  <span className="md:hidden">&darr; VIOLATION &darr;</span>
                </div>
              </div>
              <div className="gradient-border p-5 text-center border-red/20">
                <div className="text-3xl mb-3">🧠</div>
                <p className="font-mono text-[10px] text-red tracking-wider uppercase mb-2">
                  New Context
                </p>
                <p className="text-sm text-text-secondary">
                  That query trains a commercial LLM you never consented to
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed">
              The violation is not always about secrecy. Sometimes it is just
              the wrong audience. The search query was fine as a query. It
              becomes a violation when it shows up in a commercial training
              dataset without your knowledge.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── THE INVESTIGATION ─── */}
      <section className="relative py-24 md:py-32 bg-bg-surface/50">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="The Investigation" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <SourceCard
              name="Alex Reisner"
              title='Investigation for The Atlantic (2023)'
              credential="Journalist who spent months tracing how AI companies source their training data"
              color="red"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mt-10 mb-6">
              Reisner showed how a dataset called Books3&mdash;scraped from a
              shadow library of pirated titles&mdash;ended up inside the training
              data of several major language models. The authors had no idea.
              Many only found out after journalists built a search tool that let
              writers look up their own names.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="gradient-border p-6 border-red/20 my-8">
              <p className="font-mono text-xs text-red mb-3 tracking-wider uppercase">
                Contextual Integrity in Real Time
              </p>
              <p className="text-text-secondary leading-relaxed">
                A novelist who published a book expected it to be sold, maybe
                reviewed, maybe pirated by individuals. They did not expect it to
                become training material for a commercial model that{" "}
                <span className="text-red font-semibold">
                  now competes with their own writing
                </span>
                . That story captures the gap exactly. On one side: companies
                building frontier AI. On the other: people whose work was already
                inside the model before they knew it existed.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── FROM THE OTHER SIDE ─── */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="From the Other Side of the Screen" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-amber/10 border border-amber/20 flex items-center justify-center flex-shrink-0 text-xl">
                🍽️
              </div>
              <div>
                <p className="font-serif text-xl font-semibold">DormDish</p>
                <p className="font-mono text-xs text-text-muted">
                  AI Meal Planning &middot; ~1,000 users at Rutgers
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              Running DormDish changed how I read these arguments. We collect
              dining preferences, dietary restrictions, and meal history.
              Technically I could log a lot more&mdash;session times, button
              taps, drop-off points, anything I want to pipe into a better
              prediction model.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              That would improve the product. It would also mean collecting far
              more than users expect from a meal planner.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <PullQuote>
              I understand now why big companies do it.{" "}
              <span className="text-red">
                Once the pipeline is built, the temptation is frictionless.
              </span>
            </PullQuote>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── THE WAY FORWARD ─── */}
      <section className="relative py-24 md:py-32 bg-bg-surface/50">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="The Way Forward" />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-text-secondary text-lg leading-relaxed max-w-3xl mb-6">
              The gap between what users think is happening and what actually is
              happening is not an accident. It is a design feature of the current
              system. Closing it requires more than a longer privacy policy.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <ScrollReveal delay={0}>
              <div className="gradient-border p-6 h-full">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center mb-4 text-lg">
                  🏢
                </div>
                <h3 className="font-serif text-xl font-semibold mb-1">
                  Companies
                </h3>
                <p className="font-mono text-[10px] text-cyan mb-4 tracking-wider uppercase">
                  Most direct responsibility
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  A real fix means a separate plain-language disclosure for
                  training use that is not buried in a forty-page document. It
                  means opt-out toggles that actually work and stay on. It means
                  treating training data the way the food industry treats
                  ingredients&mdash;list what is in it, list where it came from,
                  and stand behind the label.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="gradient-border p-6 h-full">
                <div className="w-10 h-10 rounded-lg bg-amber/10 border border-amber/20 flex items-center justify-center mb-4 text-lg">
                  ⚖️
                </div>
                <h3 className="font-serif text-xl font-semibold mb-1">
                  Regulators
                </h3>
                <p className="font-mono text-[10px] text-amber mb-4 tracking-wider uppercase">
                  Must catch up
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  The United States has no federal law defining what consent
                  means for training data. The EU&apos;s AI Act and GDPR are
                  imperfect, but they force companies to draw a line somewhere.
                  American regulators need to define training data as a distinct
                  category, set rules for scraped public content, and give people
                  a real path to remove their work from datasets that already
                  exist.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="gradient-border p-6 h-full">
                <div className="w-10 h-10 rounded-lg bg-red/10 border border-red/20 flex items-center justify-center mb-4 text-lg">
                  👤
                </div>
                <h3 className="font-serif text-xl font-semibold mb-1">
                  Users
                </h3>
                <p className="font-mono text-[10px] text-red mb-4 tracking-wider uppercase">
                  Largest collective power
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">
                  No one should need to read a forty-page policy to use a meal
                  planner. But users can ask sharper questions, push back when an
                  app requests permissions it does not need, and favor companies
                  that disclose more. Privacy is not something a single user
                  fixes by being careful. It is a structural problem and it needs
                  a structural answer.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── CONCLUSION ─── */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 md:px-8 text-center">
          <ScrollReveal>
            <SectionLabel text="Conclusion" />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-serif text-2xl md:text-3xl leading-snug font-semibold">
              I am not trying to abandon AI. I use it every day and I build
              with it. But the people whose data makes these systems possible{" "}
              <span className="text-cyan glow-text-cyan">
                deserve to know that is what is happening
              </span>
              .
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-text-muted text-lg mt-6 font-serif">
              Right now, most of them don&apos;t.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── WORKS CITED ─── */}
      <section className="relative py-24 md:py-32 bg-bg-surface/50">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <ScrollReveal>
            <SectionLabel text="Works Cited" />
          </ScrollReveal>

          <div className="space-y-6">
            {[
              {
                text: 'Auxier, Brooke, et al. "Americans and Privacy: Concerned, Confused and Feeling Lack of Control Over Their Personal Information." Pew Research Center, 15 Nov. 2019.',
              },
              {
                text: "Crawford, Kate. Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence. Yale University Press, 2021.",
              },
              {
                text: "Nissenbaum, Helen. Privacy in Context: Technology, Policy, and the Integrity of Social Life. Stanford University Press, 2010.",
              },
              {
                text: 'Reisner, Alex. "Revealed: The Authors Whose Pirated Books Are Powering Generative AI." The Atlantic, 19 Aug. 2023.',
              },
              {
                text: "Zuboff, Shoshana. The Age of Surveillance Capitalism: The Fight for a Human Future at the New Frontier of Power. PublicAffairs, 2019.",
              },
            ].map((source, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="flex gap-4 items-start group">
                  <span className="font-mono text-xs text-text-muted mt-1 flex-shrink-0 w-6 text-right">
                    [{i + 1}]
                  </span>
                  <p className="text-text-secondary text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                    {source.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MODES FOOTER ─── */}
      <section className="py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <p className="font-mono text-[10px] text-text-muted tracking-wider uppercase mb-6">
            Modes of Communication Utilized
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              {
                mode: "Linguistic",
                desc: "Essay text & argumentation",
              },
              {
                mode: "Visual",
                desc: "Data viz, animated graphics & typography",
              },
              {
                mode: "Spatial",
                desc: "Scroll-driven layout & responsive design",
              },
              {
                mode: "Gestural",
                desc: "Interactive \"I Agree\" button, hover states & click interactions",
              },
            ].map((m) => (
              <div
                key={m.mode}
                className="px-3 py-2 rounded-lg bg-bg-card border border-border-light"
              >
                <span className="font-mono text-[11px] text-cyan">
                  {m.mode}
                </span>
                <span className="text-text-muted text-[11px] ml-2">
                  {m.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REFLECTION CTA ─── */}
      <section className="py-16 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 md:px-8 text-center">
          <ScrollReveal>
            <p className="font-mono text-xs text-text-muted tracking-wider uppercase mb-6">
              Process &amp; Reflection
            </p>
            <Link
              href="/reflection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-bg-card border border-border-light rounded-lg font-mono text-sm tracking-wider uppercase text-text-primary hover:text-cyan hover:border-cyan transition-all duration-300 group"
            >
              Read My Reflection
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── COLOPHON ─── */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-3xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-text-muted">
            Raghav Mehta &middot; College Writing &middot; Professor Coleman
            &middot; Rutgers University &middot; May 2026
          </p>
          <p className="font-mono text-[10px] text-text-muted">
            Built with Next.js &middot; Deployed on Vercel
          </p>
        </div>
      </footer>
    </>
  );
}
