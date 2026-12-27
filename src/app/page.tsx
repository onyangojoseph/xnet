import Link from "next/link";

const themes = [
  { label: "Creativity", tone: "lilac", mark: "✳" },
  { label: "Technology", tone: "mint", mark: "⌘" },
  { label: "Culture", tone: "peach", mark: "◒" },
  { label: "Ideas", tone: "lemon", mark: "✦" },
];

const steps = [
  { number: "01", title: "Start with what moves you", copy: "Bring an interest, a question, a skill or an idea. Every meaningful community starts somewhere." },
  { number: "02", title: "Find your people", copy: "Discover spaces built around the things you care about and connect with people who care too." },
  { number: "03", title: "Make something grow", copy: "Share what you know, learn from others and help shape a community that feels like yours." },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Xnet home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>xnet<span className="brand-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">The idea</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="header-actions">
          <Link className="nav-signin" href="/login">Sign in</Link>
          <Link className="button button-dark button-small" href="/signup">Join Xnet <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-copy-block">
          <p className="eyebrow"><span className="eyebrow-dot" /> A WORLD OF COMMUNITIES</p>
          <h1>Find your people.<br /><span>Make room to grow.</span></h1>
          <p className="hero-description">A place for the interests you follow, the knowledge you share and the people who make you see things differently.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/signup">Create your account <span aria-hidden="true">↗</span></Link>
            <a className="button button-quiet" href="#about">Get to know Xnet <span aria-hidden="true">↓</span></a>
          </div>
          <p className="free-note"><span aria-hidden="true">✳</span> Community participation is free. Premium experiences are always optional.</p>
        </div>

        <div className="community-art" role="img" aria-label="Illustration of different interests coming together">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-spark spark-one">✳</div>
          <div className="art-spark spark-two">✦</div>
          <div className="art-center">
            <span className="art-center-mark">x</span>
            <span>Better, together.</span>
          </div>
          <div className="interest-card card-creativity"><span className="interest-icon">✳</span><span><b>Creativity</b><small>Make and imagine</small></span></div>
          <div className="interest-card card-technology"><span className="interest-icon">⌘</span><span><b>Technology</b><small>Explore what’s next</small></span></div>
          <div className="interest-card card-culture"><span className="interest-icon">◒</span><span><b>Culture</b><small>Share perspectives</small></span></div>
          <div className="interest-card card-ideas"><span className="interest-icon">✦</span><span><b>Ideas</b><small>Think out loud</small></span></div>
          <span className="art-caption">Different interests. Shared possibility.</span>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">A PLACE TO BELONG</div>
        <div className="intro-content">
          <h2>Not just another place to scroll.<br /><span>A place to connect.</span></h2>
          <p>Xnet brings people together around what they love, what they know and what they want to explore. Create a community, join a conversation and make space for ideas to become something more.</p>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <div><div className="section-kicker">YOUR COMMUNITY, YOUR WAY</div><h2>Good things grow<br />when we grow <em>together.</em></h2></div>
          <p>Whether you arrive with a passion, a profession or a question, there is room to find your people and build something meaningful.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <div className="step-rule" />
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="free-section">
        <div className="free-art" aria-hidden="true">
          <div className="free-art-ring ring-a" /><div className="free-art-ring ring-b" />
          <div className="free-art-star">✳</div><div className="free-art-label">Open by nature.<br />Optional by design.</div>
        </div>
        <div className="free-content">
          <div className="section-kicker">BELONGING COMES FIRST</div>
          <h2>Community is for<br /><em>everyone.</em></h2>
          <p>Joining a community and taking part in ordinary discussions should never depend on your ability to pay. Xnet is built on free participation, with optional premium experiences for those who want to go further.</p>
          <div className="free-points"><span><b>01</b> Free community membership</span><span><b>02</b> Open everyday participation</span><span><b>03</b> Optional premium experiences</span></div>
        </div>
      </section>

      <section className="closing-section">
        <div className="closing-decoration" aria-hidden="true">✳</div>
        <p className="eyebrow">YOUR PEOPLE ARE OUT THERE</p>
        <h2>Bring your curiosity.<br /><span>Find your community.</span></h2>
        <p>Start with what you love. See where it takes you.</p>
        <Link className="button button-light" href="/signup">Join Xnet <span aria-hidden="true">↗</span></Link>
      </section>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/" aria-label="Xnet home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>xnet<span className="brand-period">.</span></span></Link>
        <p>Find your people. Make room to grow.</p>
        <div className="footer-meta"><span>© {new Date().getFullYear()} Xnet</span><span>A Globe Technologies Ltd. product · Globe Software Division</span></div>
      </footer>
    </main>
  );
}
