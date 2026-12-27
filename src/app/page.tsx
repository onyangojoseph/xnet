import Link from "next/link";

const benefits = [
  { number: "01", title: "Find your people", copy: "Discover spaces shaped by the interests, ideas and experiences that matter to you.", symbol: "✳", tone: "benefit-lilac" },
  { number: "02", title: "Bring something to share", copy: "Your knowledge, perspective and curiosity can make a community richer.", symbol: "↗", tone: "benefit-mint" },
  { number: "03", title: "Grow together", copy: "Turn shared interests into conversations, relationships and meaningful progress.", symbol: "✦", tone: "benefit-peach" },
];

const features = [
  { number: "01", title: "Communities with a purpose", copy: "Create or join a space around a profession, passion, industry, hobby or idea.", tone: "feature-lilac", symbol: "✳" },
  { number: "02", title: "Conversations that connect", copy: "Ask questions, exchange perspectives and take part in discussions that matter.", tone: "feature-mint", symbol: "↗" },
  { number: "03", title: "Knowledge worth sharing", copy: "Learn from the experience of others and contribute what you know.", tone: "feature-peach", symbol: "⌘" },
  { number: "04", title: "More ways to go deeper", copy: "Communities may offer optional premium experiences. Everyday participation stays open.", tone: "feature-lime", symbol: "✦" },
];

const journey = [
  { number: "01", title: "Discover", copy: "Explore communities around your interests, knowledge and curiosity." },
  { number: "02", title: "Join", copy: "Become part of a space that feels relevant to you." },
  { number: "03", title: "Participate", copy: "Join discussions, share ideas and learn from others." },
  { number: "04", title: "Connect", copy: "Build relationships through the things you have in common." },
  { number: "05", title: "Grow", copy: "Contribute, create and help your community move forward." },
];

const communityExamples = [
  { name: "The Creative Practice", category: "ART · DESIGN · MAKING", tone: "lavender", symbol: "✳", note: "A space for ideas to take shape." },
  { name: "Future, Together", category: "TECHNOLOGY · INNOVATION", tone: "mint", symbol: "⌘", note: "Explore what is possible next." },
  { name: "The Culture Edit", category: "CULTURE · PERSPECTIVES", tone: "peach", symbol: "◒", note: "Different perspectives belong here." },
];

const faqs = [
  { question: "What is Xnet?", answer: "Xnet is a network of communities where people come together around interests, knowledge, expertise, professions and shared passions." },
  { question: "Is it free to join and participate?", answer: "Yes. Ordinary community membership and everyday participation are free. Community owners may offer optional paid experiences, but payment is not a requirement for taking part." },
  { question: "Can I create or join more than one community?", answer: "Yes. Your Xnet account is designed to let you discover, join and participate in multiple communities, and create spaces of your own." },
  { question: "What can a community offer?", answer: "Communities can support posts and discussions, and may offer additional experiences such as exclusive resources, events, courses or other premium content." },
  { question: "How do I get started?", answer: "Create your Xnet account, explore the communities available to you and join the spaces that match your interests." },
];

function Arrow() {
  return <span aria-hidden="true" className="orbit-arrow">↗</span>;
}

export default function HomePage() {
  return (
    <main className="orbit-site xnet-orbit-site" id="top">
      <header className="orbit-header">
        <Link className="orbit-brand" href="/" aria-label="Xnet home">
          <span className="orbit-brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>xnet<span className="orbit-brand-dot">.</span></span>
        </Link>
        <nav className="orbit-nav" aria-label="Main navigation">
          <a href="#communities">Discover</a>
          <a href="#features">Features</a>
          <a href="#journey">Your journey</a>
          <a href="#faq">FAQs</a>
        </nav>
        <div className="orbit-header-actions">
          <Link className="orbit-signin" href="/login">Sign in</Link>
          <Link className="orbit-button orbit-button-dark orbit-button-nav" href="/signup">Join Xnet <Arrow /></Link>
        </div>
      </header>

      <section className="orbit-hero xnet-orbit-hero">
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

        <div className="xnet-hero-art" role="img" aria-label="Abstract illustration of people and ideas connecting across communities">
          <div className="xnet-art-backdrop" />
          <div className="xnet-art-orbit xnet-art-orbit-one" />
          <div className="xnet-art-orbit xnet-art-orbit-two" />
          <div className="xnet-art-orbit xnet-art-orbit-three" />
          <div className="xnet-art-core"><span>✳</span><small>FIND YOUR<br />COMMUNITY</small></div>
          <div className="xnet-art-tile xnet-art-tile-one"><span>✳</span><b>Creative minds</b><small>Ideas · Making · Design</small></div>
          <div className="xnet-art-tile xnet-art-tile-two"><span>⌘</span><b>Future builders</b><small>Technology · Innovation</small></div>
          <div className="xnet-art-tile xnet-art-tile-three"><span>◒</span><b>Culture &amp; connection</b><small>People · Perspectives</small></div>
          <div className="xnet-art-note xnet-art-note-top">A place to belong <i>✦</i></div>
          <div className="xnet-art-note xnet-art-note-bottom"><i>↗</i> Different interests.<br />Shared possibility.</div>
          <span className="xnet-art-spark xnet-art-spark-one">✳</span>
          <span className="xnet-art-spark xnet-art-spark-two">✦</span>
        </div>
      </section>

      <section className="xnet-benefits" aria-label="What you can do on Xnet">
        {benefits.map((item) => (
          <article className={`xnet-benefit-card ${item.tone}`} key={item.number}>
            <div className="xnet-benefit-top"><span>{item.number} / 03</span><b>{item.symbol}</b></div>
            <div><h2>{item.title}</h2><p>{item.copy}</p></div>
          </article>
        ))}
      </section>

      <section className="orbit-intro xnet-orbit-intro" id="about">
        <div className="orbit-section-tag"><span>01</span> THE IDEA</div>
        <div className="orbit-intro-main">
          <h2>More than a place<br />to show up. <em>A place<br />to be part of.</em></h2>
          <div className="orbit-intro-aside"><span className="orbit-aside-mark">✳</span><p>We believe the things that bring us together can help us become more. Xnet gives people room to find their community, exchange ideas and build something meaningful together.</p><a href="#features">Explore what makes Xnet <span>↓</span></a></div>
        </div>
      </section>

      <section className="orbit-feature-section xnet-orbit-features" id="features">
        <div className="orbit-feature-heading"><div className="orbit-section-tag"><span>02</span> MADE FOR CONNECTION</div><h2>Everything starts<br />with <em>people.</em></h2><p>Bring your interests together with the tools to create, participate and grow as a community.</p></div>
        <div className="orbit-feature-grid">
          {features.map((feature) => (
            <article className={`orbit-feature-card ${feature.tone}`} key={feature.number}>
              <div className="feature-card-top"><span>{feature.number} / 04</span><b>{feature.symbol}</b></div>
              <div className="feature-card-bottom"><h3>{feature.title}</h3><p>{feature.copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="orbit-journey-section xnet-orbit-journey" id="journey">
        <div className="orbit-journey-top"><div><div className="orbit-section-tag"><span>03</span> YOUR JOURNEY</div><h2>From shared interests<br />to <em>shared momentum.</em></h2></div><p>There is no one way to find your people. Start with what matters to you and let the connections grow from there.</p></div>
        <div className="orbit-journey-list">
          {journey.map((step, index) => (
            <article className="orbit-journey-step" key={step.number}>
              <span className="journey-number">{step.number}</span><span className="journey-node">{index === 4 ? "✦" : "↗"}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><span className="journey-index">{index === 4 ? "GROW TOGETHER" : "THE NEXT STEP"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="orbit-community-section xnet-orbit-communities" id="communities">
        <div className="orbit-section-heading">
          <div><div className="orbit-section-tag"><span>04</span> A WORLD OF POSSIBILITIES</div><h2>Whatever moves you,<br /><em>there&apos;s room for it.</em></h2></div>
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

      <section className="xnet-open-section">
        <div className="xnet-open-art"><div className="xnet-open-ring ring-one" /><div className="xnet-open-ring ring-two" /><div className="xnet-open-center">✳</div><span className="xnet-open-label label-one">OPEN TO EVERYONE</span><span className="xnet-open-label label-two">OPTIONAL BY DESIGN</span></div>
        <div className="xnet-open-copy"><div className="orbit-section-tag"><span>05</span> BELONGING COMES FIRST</div><h2>Community should<br />never come with<br /><em>a cover charge.</em></h2><p>Joining a community and taking part in ordinary discussions should always be accessible. Xnet keeps everyday participation free, while giving communities the option to offer additional premium experiences.</p><div className="xnet-open-points"><span><b>01</b> Free membership</span><span><b>02</b> Open everyday participation</span><span><b>03</b> Optional premium experiences</span></div></div>
      </section>

      <section className="orbit-faq-section xnet-orbit-faq" id="faq">
        <div className="orbit-faq-heading"><div className="orbit-section-tag"><span>06</span> GOOD TO KNOW</div><h2>A few things<br /><em>you might wonder.</em></h2><p>Still curious? Here&apos;s a little more about the way Xnet works.</p></div>
        <div className="orbit-faq-list">
          {faqs.map((faq, index) => (
            <details className="orbit-faq-item" key={faq.question} open={index === 0}>
              <summary><span>{faq.question}</span><i aria-hidden="true">+</i></summary><p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="orbit-cta-section xnet-orbit-cta">
        <div className="cta-decoration cta-decoration-one">✳</div><div className="cta-decoration cta-decoration-two">✦</div>
        <div className="orbit-section-tag"><span>YOUR NEXT CHAPTER</span></div>
        <h2>There&apos;s a place<br />for <em>what makes you, you.</em></h2>
        <p>Bring your curiosity. Find your people. See what grows.</p>
        <Link className="orbit-button orbit-button-light" href="/signup">Join the Xnet community <Arrow /></Link>
      </section>

      <footer className="orbit-footer xnet-orbit-footer">
        <div className="orbit-footer-main"><Link className="orbit-brand" href="/" aria-label="Xnet home"><span className="orbit-brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span><span>xnet<span className="orbit-brand-dot">.</span></span></Link><p>A world of communities.<br />A little more connected.</p><div className="orbit-footer-links"><a href="#about">About</a><a href="#features">Features</a><a href="#journey">Your journey</a><a href="#faq">FAQs</a><Link href="/login">Sign in</Link><Link href="/signup">Join Xnet</Link></div></div>
        <div className="orbit-footer-bottom"><span>© {new Date().getFullYear()} Xnet. All rights reserved.</span><span>A Globe Technologies Ltd. product · Globe Software Division</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
