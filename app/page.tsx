/* eslint-disable @next/next/no-img-element */

const finalScreens = {
  login: {
    src: "/final-screens/login.png",
    alt: "Final Attune login screen.",
  },
  signUp: {
    src: "/final-screens/sign-up.png",
    alt: "Final Attune sign up screen.",
  },
  pairingEntry: {
    src: "/final-screens/pairing-entry.png",
    alt: "Final Attune pairing entry screen for connecting with a partner.",
  },
  pairCode: {
    src: "/final-screens/pair-code.png",
    alt: "Final Attune pair code and waiting screen.",
  },
  connected: {
    src: "/final-screens/connected.png",
    alt: "Final Attune connected confirmation screen.",
  },
  coupleHome: {
    src: "/final-screens/couple-home.png",
    alt: "Final Attune connected Couple Space home screen.",
  },
  moodCheckIn: {
    src: "/final-screens/mood-check-in.png",
    alt: "Final Attune daily mood check-in screen.",
  },
  relationshipAnalysis: {
    src: "/final-screens/relationship-analysis.png",
    alt: "Final Attune relationship analysis screen.",
  },
  relationshipNeed: {
    src: "/final-screens/relationship-need.png",
    alt: "Final Attune relationship need screen.",
  },
  recommendationFit: {
    src: "/final-screens/recommendation-fit.png",
    alt: "Final Attune recommendation reasoning screen.",
  },
  sharedActivity: {
    src: "/final-screens/shared-activity.png",
    alt: "Final Attune recommended shared activity screen.",
  },
  momentCompleted: {
    src: "/final-screens/moment-completed.png",
    alt: "Final Attune moment completed screen.",
  },
};

const buildChapters = [
  {
    label: "Connect",
    headline: "Two accounts become one Couple Space.",
    body: "The first product step is not browsing content. It is creating a private relationship container where both partners belong.",
    screens: [
      { title: "Login", ...finalScreens.login },
      { title: "Sign Up", ...finalScreens.signUp },
      { title: "Pairing Entry", ...finalScreens.pairingEntry },
      { title: "Pair Code", ...finalScreens.pairCode },
      { title: "Connected", ...finalScreens.connected },
    ],
  },
  {
    label: "Check In",
    headline: "Each partner shares one lightweight emotional signal.",
    body: "The check-in is intentionally short. It gives Attune enough context without making emotional maintenance feel clinical or heavy.",
    screens: [{ title: "Daily Mood Check-In", ...finalScreens.moodCheckIn }],
  },
  {
    label: "Understand",
    headline: "Attune reads the relationship context before suggesting what to do.",
    body: "Mood, timing, and both partners' check-ins become a simple relationship need the couple can understand at a glance.",
    screens: [
      { title: "Relationship Analysis", ...finalScreens.relationshipAnalysis },
      { title: "Relationship Need", ...finalScreens.relationshipNeed },
      { title: "Why This Fits", ...finalScreens.recommendationFit },
    ],
  },
  {
    label: "Experience",
    headline: "The recommendation is small enough to fit real life.",
    body: "Instead of asking for another long conversation, Attune offers one manageable shared activity.",
    screens: [{ title: "Shared Activity", ...finalScreens.sharedActivity }],
  },
  {
    label: "Remember",
    headline: "Completed moments become shared relationship memory.",
    body: "The product loop ends by helping the couple recognize that a small ritual still counts as connection.",
    screens: [{ title: "Moment Completed", ...finalScreens.momentCompleted }],
  },
];

const prototypeFlow = [
  { step: "Connect", ...finalScreens.pairingEntry },
  { step: "Check In", ...finalScreens.moodCheckIn },
  { step: "Understand", ...finalScreens.relationshipNeed },
  { step: "Experience", ...finalScreens.sharedActivity },
  { step: "Remember", ...finalScreens.momentCompleted },
];

const nextSteps = [
  "More nuanced activity recommendations based on completed moments.",
  "Better asynchronous experiences for couples in different time zones.",
  "Stronger privacy controls around check-in history and shared memory.",
  "Gentle long-term insights that help couples recognize the moments that bring them closer.",
];

const identityColors = [
  {
    name: "Attune Orange",
    value: "#ef542c",
    reason: "Warmth, energy, and emotional signal.",
  },
  {
    name: "Warm Cream",
    value: "#fbf2e6",
    reason: "Calm, intimacy, and softness.",
  },
  {
    name: "Deep Brown",
    value: "#2d2119",
    reason: "Grounding, trust, and strong contrast.",
  },
];

function PhoneShot({
  src,
  alt,
  className = "",
  title,
  caption,
}: {
  src: string;
  alt: string;
  className?: string;
  title?: string;
  caption?: string;
}) {
  return (
    <figure className={`phone-shot ${className}`}>
      <div className="phone-frame">
        <img src={src} alt={alt} />
      </div>
      {(title || caption) && (
        <figcaption>
          {title && <strong>{title}</strong>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function DecisionNote({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <img
      className={`brand-logo ${className}`}
      src="/brand/attune-logo.jpg"
      alt="Attune logo"
    />
  );
}

function HeroLogo({ className = "" }: { className?: string }) {
  return (
    <img
      className={`brand-logo ${className}`}
      src="/brand/attune-logo-transparent.png"
      alt="Attune logo"
    />
  );
}

export default function Home() {
  return (
    <main className="attune-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">UX/UI Case Study</p>
            <h1 id="hero-title" className="hero-logo-title">
              <HeroLogo className="hero-logo" />
            </h1>
            <p className="hero-lede">
              A relationship-support app that helps long-distance couples turn
              emotional check-ins into meaningful shared moments.
            </p>
          </div>

          <div className="hero-screens" aria-label="Final Attune product screens">
            <PhoneShot
              src={finalScreens.coupleHome.src}
              alt={finalScreens.coupleHome.alt}
              className="hero-phone hero-phone-main"
            />
            <PhoneShot
              src={finalScreens.moodCheckIn.src}
              alt={finalScreens.moodCheckIn.alt}
              className="hero-phone hero-phone-left"
            />
            <PhoneShot
              src={finalScreens.sharedActivity.src}
              alt={finalScreens.sharedActivity.alt}
              className="hero-phone hero-phone-right"
            />
          </div>
        </div>
      </section>

      <section className="problem-section">
        <div className="shell problem-grid">
          <div>
            <p className="eyebrow">01 - The Problem</p>
            <h2>
              Constant communication does not always{" "}
              <span className="no-break">create connection.</span>
            </h2>
          </div>
          <div className="problem-copy">
            <p>
              Long-distance couples can message throughout the day and still
              feel emotionally disconnected. Existing tools are effective at
              exchanging messages, photos, and calls, but communication volume
              does not necessarily reveal what the relationship needs in that
              moment.
            </p>
            <p className="callout">
              What if a relationship app helped couples decide how to connect,
              instead of simply giving them another place to talk?
            </p>
          </div>
        </div>
      </section>

      <section className="user-section shell">
        <div className="user-intro">
          <div className="section-head">
          <p className="eyebrow">02 - The User</p>
          <h2>I started with a problem I was already living with.</h2>
          <p>
            Living apart made me realize that frequent communication and
            emotional connection are not always the same thing. There are days
            when both people care, but different schedules, moods, and energy
            levels make it difficult to know what kind of connection would
            <span className="no-break"> actually help.</span>
          </p>
          <p>
            This became a self-informed primary user perspective: a real
            long-distance relationship experience used to identify a broader
            need shared by couples trying to stay close through digital routines.
          </p>
          </div>
          <div className="user-note">
            <span>Primary Perspective</span>
            <p>
              Attune is designed from the tension between caring about someone
              and not always having the same emotional bandwidth at the same
              time.
            </p>
          </div>
        </div>
        <div className="user-grid">
          <article>
            <span>Different Rhythms</span>
            <p>
              Schedules, routines, time zones, and emotional states do not
              always align.
            </p>
          </article>
          <article>
            <span>Low Emotional Bandwidth</span>
            <p>
              Sometimes we want to feel close without starting another long
              conversation.
            </p>
          </article>
          <article>
            <span>Knowing What To Do</span>
            <p>
              The challenge is not always reaching each other. It is knowing
              what kind of shared moment fits right now.
            </p>
          </article>
        </div>
      </section>

      <section className="process-section">
        <div className="shell">
          <div className="section-head">
            <p className="eyebrow">03 - The Process</p>
            <h2>The direction became clearer when the product stopped starting with activities.</h2>
            <p>
              The most useful process work was not about adding more features.
              It helped simplify the path around one daily emotional check-in.
            </p>
          </div>
          <div className="process-grid">
            <figure>
              <div className="process-media process-media-critical">
                <img
                  src="/attune-critical-path.png"
                  alt="Attune process diagram showing the early critical path."
                />
              </div>
              <figcaption>
                An early path asked users to move quickly toward shared activity,
                so the flow was reframed around first understanding the couple&apos;s
                emotional context.
              </figcaption>
            </figure>
            <figure>
              <div className="process-media process-media-logic">
                <img
                  src="/attune-journey-logic.png"
                  alt="Attune product logic diagram showing mood, relationship need, and recommendation."
                />
              </div>
              <figcaption>
                The later logic connected check-in, relationship need,
                recommendation, shared experience, and memory into one product
                loop.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="decisions shell">
        <div className="section-head">
          <p className="eyebrow">04 - Three Product Decisions</p>
          <h2>The final interface was shaped by three product choices.</h2>
        </div>

        <article className="decision decision-checkin">
          <div className="decision-copy">
            <p className="eyebrow">Decision 01</p>
            <h3>Check in before recommending.</h3>
            <dl>
              <DecisionNote label="What I chose">
                Attune begins with a lightweight emotional check-in before it
                recommends an activity.
              </DecisionNote>
              <DecisionNote label="What I chose against">
                Opening with a large activity library or generic date ideas.
              </DecisionNote>
              <DecisionNote label="Why">
                The same activity can feel supportive in one emotional state and
                exhausting in another. The product needs context first.
              </DecisionNote>
            </dl>
          </div>
          <div className="paired-screens">
            <PhoneShot
              src={finalScreens.moodCheckIn.src}
              alt={finalScreens.moodCheckIn.alt}
              title="Mood Check-In"
              caption="One emotional signal creates the input for the rest of the flow."
            />
            <PhoneShot
              src={finalScreens.relationshipAnalysis.src}
              alt={finalScreens.relationshipAnalysis.alt}
              title="Relationship Analysis"
              caption="Attune turns both check-ins into a gentle interpretation."
            />
          </div>
        </article>

        <article className="decision decision-space">
          <div className="decision-copy">
            <p className="eyebrow">Decision 02</p>
            <h3>Two accounts. One private Couple Space.</h3>
            <dl>
              <DecisionNote label="What I chose">
                Pairing is part of the product model, not just onboarding.
              </DecisionNote>
              <DecisionNote label="What I chose against">
                A public social network or a single-user wellness experience.
              </DecisionNote>
              <DecisionNote label="Why">
                Attune&apos;s emotional value depends on privacy, trust, and a
                space that belongs to the relationship.
              </DecisionNote>
            </dl>
          </div>
          <div className="sequence-row" aria-label="Pairing product sequence">
            <PhoneShot
              src={finalScreens.pairingEntry.src}
              alt={finalScreens.pairingEntry.alt}
              title="Pairing Entry"
            />
            <PhoneShot
              src={finalScreens.pairCode.src}
              alt={finalScreens.pairCode.alt}
              title="Pair Code + Waiting"
            />
            <PhoneShot
              src={finalScreens.connected.src}
              alt={finalScreens.connected.alt}
              title="Connected"
            />
          </div>
        </article>

        <article className="decision decision-experience">
          <div className="decision-copy">
            <p className="eyebrow">Decision 03</p>
            <h3>Recommend a small experience, not more conversation.</h3>
            <dl>
              <DecisionNote label="What I chose">
                Attune recommends one manageable shared activity based on the
                day&apos;s relationship context.
              </DecisionNote>
              <DecisionNote label="What I chose against">
                Maximizing engagement or encouraging constant messaging.
              </DecisionNote>
              <DecisionNote label="Why">
                Sometimes connection is maintained through a low-pressure shared
                ritual that fits into ordinary life.
              </DecisionNote>
            </dl>
          </div>
          <div className="sequence-row wide" aria-label="Recommendation product sequence">
            <PhoneShot
              src={finalScreens.relationshipNeed.src}
              alt={finalScreens.relationshipNeed.alt}
              title="Need"
            />
            <PhoneShot
              src={finalScreens.sharedActivity.src}
              alt={finalScreens.sharedActivity.alt}
              title="Activity"
            />
            <PhoneShot
              src={finalScreens.momentCompleted.src}
              alt={finalScreens.momentCompleted.alt}
              title="Memory"
            />
          </div>
        </article>
      </section>

      <section className="identity-section">
        <div className="shell">
          <div className="section-head">
            <p className="eyebrow">05 - Visual Identity</p>
            <h2>
              Warmth without <span className="no-break">becoming sentimental.</span>
            </h2>
            <p>
              The visual system supports Attune&apos;s product idea: emotional
              connection should feel warm, private, and grounded, not overly
              romantic or performative.
            </p>
          </div>

          <div className="identity-grid">
            <article className="logo-panel">
              <div className="logo-display">
                <BrandLogo className="identity-logo" />
              </div>
              <p>
                The final mark uses overlapping forms to reinforce the idea of
                two individual lives creating one shared emotional space. The
                heart at the center turns that shared space into a symbol of
                emotional connection.
              </p>
            </article>

            <article className="color-panel">
              <div className="color-swatches">
                {identityColors.map((color) => (
                  <div key={color.name} className="color-card">
                    <span
                      className="swatch"
                      style={{ backgroundColor: color.value }}
                    />
                    <strong>{color.name}</strong>
                    <small>{color.value}</small>
                    <p>{color.reason}</p>
                  </div>
                ))}
              </div>
              <p className="identity-note">
                I avoided the pink-and-purple visual language often associated
                with romantic products. Attune uses orange, cream, and deep
                brown to feel intimate and emotionally warm without becoming
                overly romantic or sentimental.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="built-section">
        <div className="shell">
          <div className="section-head built-head">
            <p className="eyebrow">06 - What I Built</p>
            <h2>A complete loop for shared connection.</h2>
            <p>
              The finished prototype is organized around one relationship loop:
              connect, check in, understand, experience, and remember.
            </p>
          </div>

          <div className="build-story">
            {buildChapters.map((chapter) => (
              <article key={chapter.label} className="build-chapter">
                <div>
                  <span>{chapter.label}</span>
                  <h3>{chapter.headline}</h3>
                  <p>{chapter.body}</p>
                </div>
                <div className="build-screens">
                  {chapter.screens.map((screen) => (
                    <PhoneShot
                      key={screen.title}
                      src={screen.src}
                      alt={screen.alt}
                      title={screen.title}
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="prototype-section shell">
        <div className="section-head">
          <p className="eyebrow">07 - Working Prototype</p>
          <h2>Working Prototype</h2>
          <p className="prototype-subtitle">
            One complete journey from pairing to shared connection.
          </p>
          <p>
            This curated prototype flow uses the final product screens to show
            how Attune moves a couple from connection setup to an actionable
            shared experience.
          </p>
        </div>
        <div className="prototype-track">
          {prototypeFlow.map((screen) => (
            <article key={screen.step} className="prototype-step">
              <span>{screen.step}</span>
              <PhoneShot src={screen.src} alt={screen.alt} />
            </article>
          ))}
        </div>
      </section>

      <section className="learning dark-section">
        <div className="shell learning-grid">
          <div className="story-copy inverse">
            <p className="eyebrow">08 - What I Learned</p>
            <h2>
              Iteration made the product lighter and{" "}
              <span className="no-break">more specific.</span>
            </h2>
            <p>
              The strongest changes came from reducing friction before the first
              meaningful action.
            </p>
          </div>
          <div className="learning-points">
            <p>
              Emotional input needed to feel lightweight, not clinical. A small
              check-in created enough context without demanding a long reflection.
            </p>
            <p>
              A broad activity library felt less useful than one recommendation
              that clearly connects to the couple&apos;s current state.
            </p>
            <p>
              Pairing and privacy were not supporting details. They were core to
              making the relationship space feel safe and intentional.
            </p>
          </div>
        </div>
      </section>

      <section className="next shell">
        <div className="section-head">
          <p className="eyebrow">09 - What&apos;s Next</p>
          <h2>Future opportunities for Attune.</h2>
        </div>
        <div className="next-list">
          {nextSteps.map((step) => (
            <p key={step}>{step}</p>
          ))}
        </div>
      </section>

      <section className="outro">
        <div className="shell outro-copy">
          <h2>
            Distance does not always need{" "}
            <span className="no-break">more communication.</span>
          </h2>
          <p>
            Sometimes, connection comes from understanding the moment and
            creating one small shared experience together.
          </p>
        </div>
      </section>
    </main>
  );
}
