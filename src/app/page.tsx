import Link from "next/link";

const communityExamples = [
  { name: "The Creative Practice", category: "ART · DESIGN · MAKING", tone: "lavender", symbol: "✳", note: "A space for ideas to take shape." },
  { name: "Future, Together", category: "TECHNOLOGY · INNOVATION", tone: "mint", symbol: "⌘", note: "Explore what is possible next." },
  { name: "The Culture Edit", category: "CULTURE · PERSPECTIVES", tone: "peach", symbol: "◒", note: "Different perspectives belong here." },
];

const features = [
  { number: "01", title: "Create a space of your own", copy: "Bring people together around an interest, a profession, a passion or an idea.", tone: "feature-lilac", symbol: "✳" },
  { number: "02", title: "Find people who get it", copy: "Explore communities shaped by the things you care about and the knowledge you want to share.", tone: "feature-mint", symbol: "⌘" },
  { number: "03", title: "Make the conversation matter", copy: "Share thoughts, ask questions and learn from people who see the world differently.", tone: "feature-peach", symbol: "↗" },
  { number: "04", title: "Go deeper when you choose", copy: "Communities can offer optional premium experiences without putting everyday participation behind a paywall.", tone: "feature-lime", symbol: "✦" },
];

const journey = [
  { number: "01", title: "Discover", copy: "Explore spaces around your interests, knowledge and curiosity." },
  { number: "02", title: "Join", copy: "Become part of a community that feels relevant to you." },
  { number: "03", title: "Participate", copy: "Join discussions, share ideas and learn from others." },
  { number: "04", title: "Connect", copy: "Build relationships through the things you have in common." },
  { number: "05", title: "Grow", copy: "Contribute, create and help your community move forward." },
];

const faqs = [
  { question: "What is Xnet?", answer: "Xnet is a network of communities where people come together around interests, knowledge, expertise, professions and shared passions." },
  { question: "Does it cost anything to join a community?", answer: "Ordinary community membership and participation are free. Community owners may offer optional paid experiences, but payment is not a requirement for everyday participation." },
  { question: "Can I create my own community?", answer: "Yes. Xnet is designed to let people create and manage communities around the subjects and experiences they want to bring people together around." },
  { question: "What can communities offer?", answer: "Communities can support posts and discussions, and may offer additional experiences such as exclusive resources, events, courses or other premium content." },
];

function Arrow() {
  return <span aria-hidden="true" className="orbit-arrow">↗</span>;
}

export default function HomePage() {
  return (
    <main className="orbit-site">
      <header className="orbit-header">
        <Link className="orbit-brand" href="/" aria-label="Xnet home">
          <span className="orbit-brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>xnet<span className="orbit-brand-dot">.</span></span>
        </Link>
        <nav className="orbit-nav" aria-label="Main navigation">
          <a href="#communities">Explore</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About Xnet</a>
        </nav>
        <div className="orbit-header-actions">
          <Link className="orbit-signin" href="/login">Sign in</Link>
          <Link className="orbit-button orbit-button-dark orbit-button-nav" href="/signup">Join Xnet <Arrow /></Link>
        </div>
      </header>

      <section className="orbit-hero">
        <div className="orbit-hero-copy">
          <div className="orbit-overline"><span /> A NETWORK OF COMMUNITIES</div>
          <h1>Find your people.<br /><em>Make room to grow.</em></h1>
          <p className="orbit-hero-lede">A world of communities built around what you love, what you know and what you want to discover.</p>
          <div className="orbit-hero-actions">
            <Link className="orbit-button orbit-button-dark" href="/signup">Find your community <Arrow /></Link>
            <a className="orbit-text-link" href="#about">Discover the idea <span aria-hidden="true">↓</span></a>
          </div>
          <div className="orbit-free-caption"><span className="orbit-free-icon">✳</span><span>Free to join. Free to participate.<br /><b>More experiences, always optional.</b></span></div>
        </div>

        <div className="orbit-hero-visual" aria-label="Illustrative preview of different communities on Xnet">
          <div className="orbit-visual-glow" />
          <div className="orbit-visual-sticker sticker-top">A place to belong <span>✳</span></div>
          <div className="orbit-visual-window">
            <div className="orbit-window-bar"><span className="window-dots"><i /><i /><i /></span><span className="window-label">A world of communities</span><span className="window-menu">•••</span></div>
            <div className="orbit-window-content">
              <div className="orbit-window-heading"><div><small>YOUR INTERESTS, YOUR PEOPLE</small><b>Find your kind of space.</b></div><span className="window-spark">✦</span></div>
              <div className="orbit-preview-card preview-card-one"><span className="preview-symbol">✳</span><span><b>Creative minds</b><small>Make. Share. Imagine.</small></span><span className="preview-arrow">↗</span></div>
              <div className="orbit-preview-card preview-card-two"><span className="preview-symbol">⌘</span><span><b>Future builders</b><small>Ideas for what comes next.</small></span><span className="preview-arrow">↗</span></div>
              <div className="orbit-preview-card preview-card-three"><span className="preview-symbol">◒</span><span><b>Culture &amp; connection</b><small>Perspectives make us richer.</small></span><span className="preview-arrow">↗</span></div>
              <div className="orbit-window-footer"><span><i /> A little more connected.</span><b>XNET <span>✳</span></b></div>
            </div>
          </div>
          <div className="orbit-visual-sticker sticker-bottom"><span>✦</span> Different interests.<br />Shared possibility.</div>
          <div className="orbit-floating-star star-one">✳</div><div className="orbit-floating-star star-two">✦</div>
        </div>
      </section>

      <div className="orbit-marquee" aria-label="Xnet community themes">
        <div><span>INTERESTS</span><i>✳</i><span>KNOWLEDGE</span><i>✦</i><span>PASSIONS</span><i>◒</i><span>NEW PERSPECTIVES</span><i>✳</i><span>SHARED GROWTH</span></div>
      </div>

      <section className="orbit-intro" id="about">
        <div className="orbit-section-tag"><span>01</span> THE IDEA</div>
        <div className="orbit-intro-main">
          <h2>More than a place<br />to show up. <em>A place<br />to be part of.</em></h2>
          <div className="orbit-intro-aside"><span className="orbit-aside-mark">✳</span><p>We believe the things that bring us together can help us become more. Xnet gives people room to find their community, exchange ideas and build something meaningful together.</p><a href="#how-it-works">See how Xnet works <span>↓</span></a></div>
        </div>
      </section>

      <section className="orbit-community-section" id="communities">
        <div className="orbit-section-heading">
          <div><div className="orbit-section-tag"><span>02</span> A WORLD OF POSSIBILITIES</div><h2>Whatever moves you,<br /><em>there's room for it.</em></h2></div>
          <p>Communities can start with almost anything: a craft, a career, a question, a culture or a shared ambition.</p>
        </div>
        <div className="orbit-community-grid">
          {communityExamples.map((item) => (
            <article className={`orbit-community-card ${item.tone}`} key={item.name}>
              <div className="community-card-top"><span>COMMUNITY CONCEPT</span><span>{item.symbol}</span></div>
              <div className="community-card-art"><div className="community-art-shape shape-a" /><div className="community-art-shape shape-b" /><div className="community-art-shape shape-c" /><b>{item.symbol}</b></div>
              <div className="community-card-copy"><small>{item.category}</small><h3>{item.name}</h3><p>{item.note}</p></div>
              <span className="community-card-corner">↗</span>
            </article>
          ))}
        </div>
        <p className="orbit-illustration-note">Illustrative community concepts — examples of the kinds of spaces people can create.</p>
      </section>

      <section className="orbit-feature-section">
        <div className="orbit-feature-heading"><div className="orbit-section-tag"><span>03</span> MADE FOR CONNECTION</div><h2>Everything starts<br />with <em>people.</em></h2><p>Bring your interests together with the tools to create, participate and grow as a community.</p></div>
        <div className="orbit-feature-grid">
          {features.map((feature) => (
            <article className={`orbit-feature-card ${feature.tone}`} key={feature.number}>
              <div className="feature-card-top"><span>{feature.number} / 04</span><b>{feature.symbol}</b></div>
              <div className="feature-card-bottom"><h3>{feature.title}</h3><p>{feature.copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="orbit-journey-section" id="how-it-works">
        <div className="orbit-journey-top"><div><div className="orbit-section-tag"><span>04</span> YOUR JOURNEY</div><h2>From shared interests<br />to <em>shared momentum.</em></h2></div><p>There is no one way to find your people. Start with what matters to you and let the connections grow from there.</p></div>
        <div className="orbit-journey-list">
          {journey.map((step, index) => (
            <article className="orbit-journey-step" key={step.number}>
              <span className="journey-number">{step.number}</span><span className="journey-node">{index === 4 ? "✦" : "↗"}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><span className="journey-index">{index === 4 ? "GROW TOGETHER" : "THE NEXT STEP"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="orbit-free-section">
        <div className="orbit-free-art"><div className="free-art-orbit orbit-a" /><div className="free-art-orbit orbit-b" /><div className="free-art-core">✳</div><span className="free-art-label label-a">OPEN TO EVERYONE</span><span className="free-art-label label-b">OPTIONAL BY DESIGN</span></div>
        <div className="orbit-free-copy"><div className="orbit-section-tag"><span>05</span> BELONGING COMES FIRST</div><h2>Community should<br />never come with<br /><em>a cover charge.</em></h2><p>Joining a community and taking part in ordinary discussions should always be accessible. Xnet keeps everyday participation free, while giving communities the option to offer additional premium experiences.</p><div className="orbit-free-points"><span><b>01</b> Free membership</span><span><b>02</b> Open everyday participation</span><span><b>03</b> Optional premium experiences</span></div></div>
      </section>

      <section className="orbit-faq-section" id="faq">
        <div className="orbit-faq-heading"><div className="orbit-section-tag"><span>06</span> GOOD TO KNOW</div><h2>A few things<br /><em>you might wonder.</em></h2><p>Still curious? Here's a little more about the way Xnet works.</p></div>
        <div className="orbit-faq-list">
          {faqs.map((faq, index) => (
            <details className="orbit-faq-item" key={faq.question} open={index === 0}>
              <summary><span>{faq.question}</span><i aria-hidden="true">+</i></summary><p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="orbit-cta-section">
        <div className="cta-decoration cta-decoration-one">✳</div><div className="cta-decoration cta-decoration-two">✦</div>
        <div className="orbit-section-tag"><span>YOUR NEXT CHAPTER</span></div>
        <h2>There's a place<br />for <em>what makes you, you.</em></h2>
        <p>Bring your curiosity. Find your people. See what grows.</p>
        <Link className="orbit-button orbit-button-light" href="/signup">Join the Xnet community <Arrow /></Link>
      </section>

      <footer className="orbit-footer">
        <div className="orbit-footer-main"><Link className="orbit-brand" href="/" aria-label="Xnet home"><span className="orbit-brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span><span>xnet<span className="orbit-brand-dot">.</span></span></Link><p>A world of communities.<br />A little more connected.</p><div className="orbit-footer-links"><a href="#about">About</a><a href="#how-it-works">How it works</a><a href="#faq">FAQs</a><Link href="/login">Sign in</Link><Link href="/signup">Join Xnet</Link></div></div>
        <div className="orbit-footer-bottom"><span>© {new Date().getFullYear()} Xnet. All rights reserved.</span><span>A Globe Technologies Ltd. product · Globe Software Division</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></div>
      </footer>
    </main>
  );
}
