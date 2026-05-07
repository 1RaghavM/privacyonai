import Link from "next/link";

export const metadata = {
  title: "Reflection — What Big Tech Actually Does With Your Data",
};

export default function ReflectionPage() {
  return (
    <main className="min-h-screen bg-bg-deep">
      <div className="noise-overlay" />

      {/* Back link */}
      <div className="max-w-3xl mx-auto px-6 md:px-8 pt-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-text-muted hover:text-cyan transition-colors tracking-wider uppercase"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="rotate-180"
          >
            <path
              d="M6 3l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to composition
        </Link>
      </div>

      <article className="max-w-3xl mx-auto px-6 md:px-8 py-16 md:py-24">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-cyan">
              Reflection
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan/20 to-transparent" />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-4">
            Project 4 Reflection
          </h1>
          <p className="font-mono text-xs text-text-muted tracking-wider">
            Raghav Mehta &middot; Professor Coleman &middot; College Writing
            &middot; May 2026
          </p>
        </div>

        {/* Reflection body */}
        <div className="space-y-8 text-text-secondary text-lg leading-relaxed">
          <p>
            When I started this project, I knew I wanted to write about
            something I had real stakes in. AI privacy was the obvious choice. I
            use these tools every day, and I also run a small AI app, so I sit on
            both sides of the data exchange. Most of what I had read on the topic
            felt either too academic or too alarmist, and I wanted to write
            something in between. The guiding question came out of that
            gap.{" "}
            <span className="text-text-primary font-semibold italic">
              How does user data actually get used to train AI models, and why
              does almost nobody know?
            </span>{" "}
            I picked it because I wanted a question that did not have a clean
            answer. The <em>how</em> part is technical. The <em>why</em> part is
            about disclosure, design, and incentives. Holding both together gave
            me room to explore.
          </p>

          <p>
            My audience is people my age who grew up online but never thought
            hard about what they were trading for free apps. That shaped a lot of
            my choices. I avoided heavy academic phrasing. I leaned on plain
            words and short sentences. I used DormDish as a running example
            because most of my readers are college students and a meal planner is
            something they understand right away.
          </p>

          {/* Modes section */}
          <div className="gradient-border p-6 my-12">
            <p className="font-mono text-xs text-cyan mb-4 tracking-wider uppercase">
              Modes of Communication
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              For modes of communication I used{" "}
              <span className="text-cyan font-semibold">Linguistic</span>,{" "}
              <span className="text-cyan font-semibold">Visual</span>,{" "}
              <span className="text-cyan font-semibold">Spatial</span>, and{" "}
              <span className="text-cyan font-semibold">Gestural</span>.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="font-mono text-xs text-cyan mt-1 w-20 flex-shrink-0 text-right">
                  Linguistic
                </span>
                <p className="text-sm text-text-secondary">
                  The essay does most of the argumentative work. I avoided heavy
                  academic phrasing and leaned on plain words and short
                  sentences.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-mono text-xs text-cyan mt-1 w-20 flex-shrink-0 text-right">
                  Visual
                </span>
                <p className="text-sm text-text-secondary">
                  The page presents source quotes, key terms like surveillance
                  capitalism and contextual integrity, and supporting graphics
                  like the data pipeline visualization. The visual mode lets me
                  set ideas apart so a reader who is skimming still picks up the
                  main beats.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-mono text-xs text-cyan mt-1 w-20 flex-shrink-0 text-right">
                  Spatial
                </span>
                <p className="text-sm text-text-secondary">
                  I split the project into separate sections, each one building
                  on the last, so the reader moves through the argument the same
                  way I built it. Putting Zuboff before Crawford before
                  Nissenbaum was a deliberate spatial choice. Each thinker adds a
                  layer the previous one set up.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-mono text-xs text-cyan mt-1 w-20 flex-shrink-0 text-right">
                  Gestural
                </span>
                <p className="text-sm text-text-secondary">
                  The interactive &ldquo;I Agree&rdquo; button in the hero
                  section demonstrates the core argument through user
                  interaction&mdash;a single tap reveals the hidden data
                  extraction, mirroring the real experience of accepting a
                  privacy policy.
                </p>
              </div>
            </div>
          </div>

          <p>
            I picked these modes because the topic is dense and a reader needs
            more than one entry point. Some people will read the full essay. Some
            will scan the headings and pull terms out of the visual elements.
            Some will follow the spatial flow and let the structure carry them.
            All three roads lead to the same conclusion. The data pipeline is
            built on people who do not know it exists.
          </p>

          <p>
            The hardest part of the project was deciding what not to include.
            Privacy is a huge field and I had to keep cutting. The biggest lesson
            I am taking from this is that good multimodal work is not about
            layering more on.{" "}
            <span className="text-text-primary font-semibold">
              It is about picking the modes that actually serve the argument and
              trusting them to do their job.
            </span>
          </p>
        </div>

        {/* Back to composition */}
        <div className="mt-20 pt-8 border-t border-border">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted hover:text-cyan transition-colors tracking-wider uppercase"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="rotate-180"
            >
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to composition
          </Link>
        </div>
      </article>
    </main>
  );
}
