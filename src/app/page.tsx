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
  return <span aria-hidden="true" className="xnet-arrow">↗</span>;
}

export default function HomePage() {
  return (
    <main className="xnet-site" id="top">
      <header className="xnet-header">
        <Link className="xnet-brand" href="/" aria-label="Xnet home">
          <img className="xnet-brand-image" src="/logo.png" alt="Xnet" />
        </Link>
        <div className="xnet-header-actions">
          <Link className="xnet-signin" href="/login">Sign in</Link>
          <Link className="xnet-button xnet-button-dark xnet-button-nav" href="/signup">Join Xnet <Arrow /></Link>
        </div>
      </header>

      <section className="xnet-hero">
        <div className="xnet-hero-copy">
          <div className="xnet-overline"><span /> A NETWORK OF EXPERT COMMUNITIES</div>
          <h1>Your expertise<br /><em>deserves a community.</em></h1>
          <p className="xnet-hero-lede">Build a community around what you know, what you do or what you are passionate about. Meet people who share your interests, share knowledge and grow together.</p>
          <div className="xnet-hero-actions">
            <Link className="xnet-button xnet-button-dark" href="/signup">Create Account <Arrow /></Link>
            <Link className="xnet-text-link" href="/login">Sign in <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <div className="xnet-hero-art" role="img" aria-label="Illustrative world map showing independent expert communities connected through the Xnet platform">
          <div className="xnet-world-map-stage">
            <div className="xnet-map-glow" />
            <div className="xnet-map-topline"><span className="xnet-map-live-dot" /> ONE GLOBAL NETWORK</div>
            <svg className="xnet-world-map" viewBox="0 0 760 520" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="continentFill" x1="100" y1="70" x2="650" y2="440" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E7E2FF" />
                  <stop offset=".52" stopColor="#D8EDE8" />
                  <stop offset="1" stopColor="#FCE5DE" />
                </linearGradient>
                <linearGradient id="mapLine" x1="110" y1="100" x2="660" y2="430" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8A7AF0" />
                  <stop offset="1" stopColor="#67B9A1" />
                </linearGradient>
              </defs>
              <g className="xnet-map-graticule">
                <path d="M75 170H685M55 260H705M75 350H685M170 70V445M285 45V465M400 35V475M515 45V465M630 70V445" />
                <ellipse cx="380" cy="260" rx="305" ry="190" />
                <ellipse cx="380" cy="260" rx="205" ry="190" />
                <path d="M78 260H682M380 66V454" />
              </g>
              <g className="xnet-map-land" fill="url(#continentFill)">
                <path d="M91 139 119 111 157 100 184 112 211 105 236 119 252 143 241 163 222 169 214 190 193 202 181 229 161 239 145 225 126 225 111 207 96 183 78 169Z" />
                <path d="m218 244 25 8 23 25 8 35-12 31-8 39-18 43-16 28-13-22-5-38-15-34 4-38-9-29 11-26Z" />
                <path d="m327 122 24-22 39-9 27 12 31-5 27 13 18-2 24 18 33-4 36 17 26 24-10 18-35-2-19 16-31-6-17 15-24-2-16 22-24-8-13-21-26-2-20-17-24 3-15-20-25 2-18-20Z" />
                <path d="m365 216 31-12 37 9 25 26 9 36-14 38-20 23-14 41-24 37-18-21-6-39-19-28-7-36-17-29 6-29Z" />
                <path d="m518 298 27-19 37 4 29 17 15 27-12 22-31 5-20 19-28-8-18-24-15-22Z" />
                <path d="m594 370 26-11 31 8 12 17-17 17-30-3-20-11Z" />
                <path d="m282 86 18-13 22 7-2 18-23 8Z" />
              </g>
              <g className="xnet-map-coast" fill="none">
                <path d="M91 139 119 111 157 100 184 112 211 105 236 119 252 143 241 163 222 169 214 190 193 202 181 229 161 239 145 225 126 225 111 207 96 183 78 169Z" />
                <path d="m218 244 25 8 23 25 8 35-12 31-8 39-18 43-16 28-13-22-5-38-15-34 4-38-9-29 11-26Z" />
                <path d="m327 122 24-22 39-9 27 12 31-5 27 13 18-2 24 18 33-4 36 17 26 24-10 18-35-2-19 16-31-6-17 15-24-2-16 22-24-8-13-21-26-2-20-17-24 3-15-20-25 2-18-20Z" />
                <path d="m365 216 31-12 37 9 25 26 9 36-14 38-20 23-14 41-24 37-18-21-6-39-19-28-7-36-17-29 6-29Z" />
              </g>
              <g className="xnet-map-connections">
                <path d="M164 177Q265 83 386 167T592 175" />
                <path d="M164 177Q265 330 390 285T574 325" />
                <path d="M386 167Q415 215 390 285" />
                <path d="M164 177Q260 210 390 285" />
                <path d="M386 167Q490 130 592 175" />
              </g>
              <g className="xnet-map-points">
                <circle cx="164" cy="177" r="8" /><circle cx="386" cy="167" r="8" /><circle cx="592" cy="175" r="8" /><circle cx="390" cy="285" r="8" /><circle cx="574" cy="325" r="8" />
              </g>
            </svg>
            <div className="xnet-map-hub"><span className="xnet-map-hub-mark">x</span><b>Xnet</b><small>THE COMMUNITY NETWORK</small></div>
            <div className="xnet-map-community xnet-map-community-creative"><span className="xnet-map-community-icon">✳</span><span><b>Creative Practice</b><small>ART · DESIGN · MAKING</small></span></div>
            <div className="xnet-map-community xnet-map-community-tech"><span className="xnet-map-community-icon">⌘</span><span><b>Future, Together</b><small>TECH · INNOVATION</small></span></div>
            <div className="xnet-map-community xnet-map-community-earth"><span className="xnet-map-community-icon">◒</span><span><b>Climate &amp; Nature</b><small>SCIENCE · PLANET</small></span></div>
            <div className="xnet-map-community xnet-map-community-learn"><span className="xnet-map-community-icon">✦</span><span><b>Learning Circle</b><small>IDEAS · EDUCATION</small></span></div>
            <div className="xnet-map-caption">Different interests. Independent communities. One network.</div>
            <span className="xnet-map-spark xnet-map-spark-one">✳</span><span className="xnet-map-spark xnet-map-spark-two">✦</span>
          </div>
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

      <section className="xnet-intro" id="about">
        <div className="xnet-section-tag"><span>01</span> THE IDEA</div>
        <div className="xnet-intro-main">
          <h2>One network.<br /><em>Many communities.</em></h2>
          <div className="xnet-intro-aside"><span className="xnet-aside-mark">✳</span><p>Xnet brings together communities built by people around their expertise, knowledge, skills and interests. Discover a community that matters to you, or create one and bring people together around what you know.</p><a href="#features">Discover what you can build <span>↓</span></a></div>
        </div>
      </section>

      <section className="xnet-feature-section" id="features">
        <div className="xnet-feature-heading"><div className="xnet-section-tag"><span>02</span> DISCOVER · BUILD · GROW</div><h2>Bring your expertise.<br /><em>Build something together.</em></h2><p>Discover communities, build your own and grow through shared knowledge and meaningful connections.</p></div>
        <div className="xnet-feature-grid">
          {features.map((feature) => (
            <article className={`xnet-feature-card ${feature.tone}`} key={feature.number}>
              <div className="feature-card-top"><span>{feature.number} / 04</span><b>{feature.symbol}</b></div>
              <div className="feature-card-bottom"><h3>{feature.title}</h3><p>{feature.copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="xnet-journey-section" id="journey">
        <div className="xnet-journey-top"><div><div className="xnet-section-tag"><span>03</span> YOUR JOURNEY</div><h2>From what you know<br />to <em>what you can build.</em></h2></div><p>Discover communities that interest you. Build one around your own expertise. Then connect, contribute and grow together.</p></div>
        <div className="xnet-journey-list">
          {journey.map((step, index) => (
            <article className="xnet-journey-step" key={step.number}>
              <span className="journey-number">{step.number}</span><span className="journey-node">{index === 4 ? "✦" : "↗"}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><span className="journey-index">{index === 4 ? "GROW TOGETHER" : "THE NEXT STEP"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="xnet-community-section" id="communities">
        <div className="xnet-section-heading">
          <div><div className="xnet-section-tag"><span>04</span> COMMUNITIES START WITH YOU</div><h2>What you know,<br /><em>what you do, what you love.</em></h2></div>
          <p>Every expertise, skill and passion can bring people together. These illustrative concepts show the range of communities people could build on Xnet.</p>
        </div>
        <div className="xnet-community-grid">
          {communityExamples.map((item) => (
            <article className={`xnet-community-card ${item.tone}`} key={item.name}>
              <div className="community-card-top"><span>COMMUNITY CONCEPT</span><span>{item.symbol}</span></div>
              <div className="community-card-art"><div className="community-art-shape shape-a" /><div className="community-art-shape shape-b" /><div className="community-art-shape shape-c" /><b>{item.symbol}</b></div>
              <div className="community-card-copy"><small>{item.category}</small><h3>{item.name}</h3><p>{item.note}</p></div>
              <span className="community-card-corner">↗</span>
            </article>
          ))}
        </div>
        <p className="xnet-illustration-note">Illustrative community concepts — examples of the kinds of spaces people can create.</p>
      </section>

      <section className="xnet-open-section">
        <div className="xnet-open-art"><div className="xnet-open-ring ring-one" /><div className="xnet-open-ring ring-two" /><div className="xnet-open-center">✳</div><span className="xnet-open-label label-one">OPEN TO EVERYONE</span><span className="xnet-open-label label-two">OPTIONAL BY DESIGN</span></div>
        <div className="xnet-open-copy"><div className="xnet-section-tag"><span>05</span> OPEN COMMUNITIES</div><h2>Build openly.<br />Participate freely.<br /><em>Grow together.</em></h2><p>Xnet is built around accessible communities. Ordinary membership and everyday participation are free, while community builders can choose to offer additional premium experiences.</p><div className="xnet-open-points"><span><b>01</b> Free membership</span><span><b>02</b> Open everyday participation</span><span><b>03</b> Optional premium experiences</span></div></div>
      </section>

      <section className="xnet-faq-section" id="faq">
        <div className="xnet-faq-heading"><div className="xnet-section-tag"><span>06</span> GOOD TO KNOW</div><h2>Getting to know<br /><em>your Xnet.</em></h2><p>Still curious? Here&apos;s a little more about the way Xnet works.</p></div>
        <div className="xnet-faq-list">
          {faqs.map((faq, index) => (
            <details className="xnet-faq-item" key={faq.question} open={index === 0}>
              <summary><span>{faq.question}</span><i aria-hidden="true">+</i></summary><p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="xnet-cta-section">
        <div className="cta-decoration cta-decoration-one">✳</div><div className="cta-decoration cta-decoration-two">✦</div>
        <div className="xnet-section-tag"><span>YOUR NEXT CHAPTER</span></div>
        <h2>What you know<br /><em>can bring people together.</em></h2>
        <p>Build a community around what you know, what you do or what you are passionate about.</p>
        <Link className="xnet-button xnet-button-light" href="/signup">Build your Xnet community <Arrow /></Link>
      </section>

      <footer className="xnet-footer">
        <div className="xnet-footer-main"><Link className="xnet-brand" href="/" aria-label="Xnet home"><img className="xnet-brand-image" src="/logo.png" alt="Xnet" /></Link><p>A network of expert communities.<br />Built by people like you.</p><div className="xnet-footer-links"><a href="#about">About</a><a href="#features">Features</a><a href="#journey">Your journey</a><a href="#faq">FAQs</a><Link href="/login">Sign in</Link><Link href="/signup">Build your community</Link></div></div>
        <div className="xnet-footer-bottom"><span>© {new Date().getFullYear()} Xnet. All rights reserved.</span><span>A Globe Technologies Ltd. product · Globe Software Division</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
