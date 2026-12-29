import Link from "next/link";

const benefits = [
  { number: "01", title: "Discover communities", copy: "Explore a network of communities built around expertise, knowledge, skills and interests.", symbol: "✳", tone: "benefit-lilac" },
  { number: "02", title: "Build your community", copy: "Turn what you know, what you do or what you are passionate about into a place people can share.", symbol: "↗", tone: "benefit-mint" },
  { number: "03", title: "Grow through connection", copy: "Exchange knowledge, build relationships and help your community move forward.", symbol: "✦", tone: "benefit-peach" },
];

const features = [
  { number: "01", title: "Communities built on expertise", copy: "Create or join a community around what you know, what you do or what you are passionate about.", tone: "feature-lilac", symbol: "✳" },
  { number: "02", title: "Conversations that connect", copy: "Bring your questions, perspectives and experience into discussions with people who share your interests.", tone: "feature-mint", symbol: "↗" },
  { number: "03", title: "Knowledge worth sharing", copy: "Share what you know and learn from the knowledge and experience of others.", tone: "feature-peach", symbol: "⌘" },
  { number: "04", title: "Room to go deeper", copy: "Communities may offer optional premium experiences, while everyday membership and participation remain free.", tone: "feature-lime", symbol: "✦" },
];

const journey = [
  { number: "01", title: "Discover", copy: "Explore a network of communities across expertise, professions, skills and passions." },
  { number: "02", title: "Build", copy: "Create your own community around what you know, do or love." },
  { number: "03", title: "Participate", copy: "Take part in discussions, exchange ideas and share your experience." },
  { number: "04", title: "Connect", copy: "Meet people who share your interests and learn from different perspectives." },
  { number: "05", title: "Grow", copy: "Develop your knowledge, relationships and community over time." },
];

const communityExamples = [
  { name: "The Creative Practice", category: "ART · DESIGN · MAKING", tone: "lavender", symbol: "✳", note: "A space for ideas to take shape." },
  { name: "Future, Together", category: "TECHNOLOGY · INNOVATION", tone: "mint", symbol: "⌘", note: "Explore what is possible next." },
  { name: "The Culture Edit", category: "CULTURE · PERSPECTIVES", tone: "peach", symbol: "◒", note: "Different perspectives belong here." },
];

const faqs = [
  { question: "What is Xnet?", answer: "Xnet is a network of expert communities. People create and build communities around their expertise, knowledge, skills and interests." },
  { question: "Is it free to join and participate?", answer: "Yes. Ordinary community membership and everyday participation are free. Community owners may offer optional paid experiences, but payment is not a requirement for taking part." },
  { question: "Who can build a community on Xnet?", answer: "Anyone with knowledge, skills, experience or a passion to share can build a community. You do not need a formal title or qualification to bring people together around a subject." },
  { question: "Can I join communities as well as create one?", answer: "Absolutely. Discover and participate in communities that interest you, and build your own community too. You can do both from one Xnet account." },
  { question: "Does it cost anything to participate?", answer: "Ordinary community membership and everyday participation are free. Community owners may offer optional paid experiences, but payment is never required for ordinary participation." },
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
          <Link className="orbit-button orbit-button-dark orbit-button-nav" href="/signup">Build your community <Arrow /></Link>
        </div>
      </header>

      <section className="orbit-hero xnet-orbit-hero">
        <div className="orbit-hero-copy">
          <div className="orbit-overline"><span /> A NETWORK OF EXPERT COMMUNITIES</div>
          <h1>Your expertise.<br /><em>Your community.</em></h1>
          <p className="orbit-hero-lede">Build a community around what you know, what you do or what you are passionate about. Discover people who share your interests, exchange knowledge and grow together.</p>
          <div className="orbit-hero-actions">
            <Link className="orbit-button orbit-button-dark" href="/signup">Build your Xnet community <Arrow /></Link>
            <a className="orbit-text-link" href="#about">Discover Xnet <span aria-hidden="true">↓</span></a>
          </div>
          <div className="orbit-free-caption"><span className="orbit-free-icon">✳</span><span>Free to join. Free to participate.<br /><b>Premium experiences are always optional.</b></span></div>
        </div>

        <div className="xnet-hero-art" role="img" aria-label="Abstract illustration of people and ideas connecting across communities">
          <div className="xnet-art-backdrop" />
          <div className="xnet-art-orbit xnet-art-orbit-one" />
          <div className="xnet-art-orbit xnet-art-orbit-two" />
          <div className="xnet-art-orbit xnet-art-orbit-three" />
          <div className="xnet-art-core"><span>✳</span><small>EXPERT<br />COMMUNITIES</small></div>
          <div className="xnet-art-tile xnet-art-tile-one"><span>✳</span><b>Creative community</b><small>Ideas · Making · Design</small></div>
          <div className="xnet-art-tile xnet-art-tile-two"><span>⌘</span><b>Technology experts</b><small>Technology · Innovation</small></div>
          <div className="xnet-art-tile xnet-art-tile-three"><span>◒</span><b>Culture &amp; ideas</b><small>People · Perspectives</small></div>
          <div className="xnet-art-note xnet-art-note-top">A place to belong <i>✦</i></div>
          <div className="xnet-art-note xnet-art-note-bottom"><i>↗</i> Different expertise.<br />Shared possibility.</div>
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
          <h2>One network.<br /><em>Many communities.</em></h2>
          <div className="orbit-intro-aside"><span className="orbit-aside-mark">✳</span><p>Xnet brings together communities built by people around their expertise, knowledge, skills and interests. Discover a community that matters to you, or create one and bring people together around what you know.</p><a href="#features">Discover what you can build <span>↓</span></a></div>
        </div>
      </section>

      <section className="orbit-feature-section xnet-orbit-features" id="features">
        <div className="orbit-feature-heading"><div className="orbit-section-tag"><span>02</span> DISCOVER · BUILD · GROW</div><h2>Bring your expertise.<br /><em>Build something together.</em></h2><p>Discover communities, build your own and grow through shared knowledge and meaningful connections.</p></div>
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
        <div className="orbit-journey-top"><div><div className="orbit-section-tag"><span>03</span> YOUR JOURNEY</div><h2>From what you know<br />to <em>what you can build.</em></h2></div><p>Discover communities that interest you. Build one around your own expertise. Then connect, contribute and grow together.</p></div>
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
          <div><div className="orbit-section-tag"><span>04</span> COMMUNITIES START WITH YOU</div><h2>What you know,<br /><em>what you do, what you love.</em></h2></div>
          <p>Every expertise, skill and passion can bring people together. These illustrative concepts show the range of communities people could build on Xnet.</p>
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
        <div className="xnet-open-copy"><div className="orbit-section-tag"><span>05</span> OPEN COMMUNITIES</div><h2>Build openly.<br />Participate freely.<br /><em>Grow together.</em></h2><p>Xnet is built around accessible communities. Ordinary membership and everyday participation are free, while community builders can choose to offer additional premium experiences.</p><div className="xnet-open-points"><span><b>01</b> Free membership</span><span><b>02</b> Open everyday participation</span><span><b>03</b> Optional premium experiences</span></div></div>
      </section>

      <section className="orbit-faq-section xnet-orbit-faq" id="faq">
        <div className="orbit-faq-heading"><div className="orbit-section-tag"><span>06</span> GOOD TO KNOW</div><h2>Getting to know<br /><em>your Xnet.</em></h2><p>Still curious? Here&apos;s a little more about the way Xnet works.</p></div>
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
        <h2>What you know<br /><em>can bring people together.</em></h2>
        <p>Build a community around what you know, what you do or what you are passionate about.</p>
        <Link className="orbit-button orbit-button-light" href="/signup">Build your Xnet community <Arrow /></Link>
      </section>

      <footer className="orbit-footer xnet-orbit-footer">
        <div className="orbit-footer-main"><Link className="orbit-brand" href="/" aria-label="Xnet home"><span className="orbit-brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span><span>xnet<span className="orbit-brand-dot">.</span></span></Link><p>A network of expert communities.<br />Built by people like you.</p><div className="orbit-footer-links"><a href="#about">About</a><a href="#features">Features</a><a href="#journey">Your journey</a><a href="#faq">FAQs</a><Link href="/login">Sign in</Link><Link href="/signup">Build your community</Link></div></div>
        <div className="orbit-footer-bottom"><span>© {new Date().getFullYear()} Xnet. All rights reserved.</span><span>A Globe Technologies Ltd. product · Globe Software Division</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
