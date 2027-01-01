import Link from "next/link";
import SiteHeader from "@/components/site-header";

const benefits = [
  { title: "Discover communities", copy: "Explore a network of communities built around expertise, knowledge, skills and interests.", image: "/discover.png", alt: "A diverse group exchanging knowledge and ideas", tone: "benefit-lilac" },
  { title: "Build your community", copy: "Turn what you know, what you do or what you are passionate about into a place people can relate with.", image: "/build.png", alt: "A young community leader presenting to an engaged group", tone: "benefit-mint" },
  { title: "Grow through connection", copy: "Exchange knowledge, build relationships and help your community move forward.", image: "/grow.png", alt: "Three people building meaningful connections through conversation", tone: "benefit-peach" },
];

const features = [
  { number: "01", title: "Find communities", copy: "Discover communities shaped by expertise, shared interests and different perspectives. What matters to you matters to others too.", tone: "feature-lilac" },
  { number: "02", title: "Make your voice count", copy: "Ask questions, exchange ideas and take part in conversations that bring different experiences and perspectives together.", tone: "feature-mint" },
  { number: "03", title: "Share what you know", copy: "Contribute your skills, insights and experience while learning from others. Everyone has something valuable to bring.", tone: "feature-peach" },
  { number: "04", title: "Take your community further", copy: "Create deeper experiences within your community through optional premium offerings. Everyday participation remains free.", tone: "feature-lime" },
];

const journey = [
  { number: "01", title: "Discover", copy: "Explore a network of communities across expertise, professions, skills and passions." },
  { number: "02", title: "Build", copy: "Create your own community around what you know, do or love." },
  { number: "03", title: "Participate", copy: "Take part in discussions, exchange ideas and share your experience." },
  { number: "04", title: "Connect", copy: "Meet people who share your interests and learn from different perspectives." },
  { number: "05", title: "Monetize", copy: "Offer optional premium experiences that create additional value for your community." },
];

const communityExamples = [
  {
    name: "Creative practice",
    category: "ART · DESIGN · CREATIVITY",
    tone: "lavender",
    imageLabel: "Artists, designers and makers sharing ideas and creative work",
    copy: "For artists, designers, makers and creative minds to share their work, exchange ideas, develop their skills and learn from one another.",
  },
  {
    name: "Technology & innovation",
    category: "TECHNOLOGY · SCIENCE · INNOVATION",
    tone: "mint",
    imageLabel: "People collaborating on technology, research and new ideas",
    copy: "For developers, researchers, entrepreneurs and curious minds exploring new ideas, solving problems and shaping what comes next.",
  },
  {
    name: "Culture & perspectives",
    category: "CULTURE · MEDIA · SOCIETY",
    tone: "peach",
    imageLabel: "People sharing stories and perspectives across cultures",
    copy: "For people to share stories, explore traditions, discuss ideas and discover perspectives that help us understand one another.",
  },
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
      <SiteHeader />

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

        <div className="xnet-hero-art">
          <img
            className="xnet-hero-image"
            src="/hero.png"
            alt="A world map connecting communities across content creation, medicine, business, music, education, technology and design"
          />
        </div>
      </section>

      <section className="xnet-benefits" aria-label="What you can do on Xnet">
        {benefits.map((item) => (
          <article className={`xnet-benefit-card ${item.tone}`} key={item.title}>
            <img className="xnet-benefit-image" src={item.image} alt={item.alt} />
            <div className="xnet-benefit-copy"><h2>{item.title}</h2><p>{item.copy}</p></div>
          </article>
        ))}
      </section>

      <section className="xnet-intro" id="about">
        <div className="xnet-section-tag"><span>01</span> THE XNET PLATFORM</div>
        <div className="xnet-intro-main">
          <h2>One network.<br /><em>Many communities.</em></h2>
          <div className="xnet-intro-aside"><p>Xnet brings together communities built by people around their expertise, knowledge, skills and interests. Discover a community that matters to you, or create one and bring people together around what you know, what you do or what you love.</p><a href="#features">Discover what you can build</a></div>
        </div>
      </section>

      <section className="xnet-feature-section" id="features">
        <div className="xnet-feature-heading"><div className="xnet-section-tag"><span>02</span> DISCOVER · BUILD · GROW</div><h2>Your expertise <em className="emphasized">deserves a community.</em></h2><p>Xnet is where shared interests become meaningful connections, inspiring people to create communities around the things they know, do and love.</p></div>
        <div className="xnet-feature-grid">
          {features.map((feature) => (
            <article className={`xnet-feature-card ${feature.tone}`} key={feature.number}>
              <div className={`feature-illustration feature-illustration-${feature.number}`} aria-hidden="true">
                {feature.number === "01" && <svg viewBox="0 0 240 132"><path d="M45 68 119 28 194 68 119 108Z" fill="#fff" stroke="#c9c1f2" strokeWidth="2"/><path d="M45 68 119 28 194 68M119 28v80" fill="none" stroke="#c9c1f2" strokeWidth="2" strokeDasharray="4 5"/><circle cx="45" cy="68" r="19" fill="#6957e8"/><circle cx="119" cy="28" r="19" fill="#d7f36a"/><circle cx="194" cy="68" r="19" fill="#ff8878"/><circle cx="119" cy="108" r="19" fill="#c9eee2"/><circle cx="45" cy="68" r="5" fill="#fff"/><circle cx="119" cy="28" r="5" fill="#17172b"/><circle cx="194" cy="68" r="5" fill="#fff"/><circle cx="119" cy="108" r="5" fill="#286d5d"/></svg>}
                {feature.number === "02" && <svg viewBox="0 0 240 132"><rect x="22" y="20" width="112" height="72" rx="18" fill="#fff" stroke="#b9e5d7" strokeWidth="2"/><path d="m54 92-12 17 34-17" fill="#fff" stroke="#b9e5d7" strokeWidth="2" strokeLinejoin="round"/><rect x="106" y="43" width="112" height="68" rx="18" fill="#6957e8"/><path d="m184 111 12 13-1-13" fill="#6957e8"/><path d="M48 47h58M48 62h42" stroke="#6957e8" strokeWidth="5" strokeLinecap="round"/><circle cx="132" cy="77" r="4" fill="#d7f36a"/><circle cx="150" cy="77" r="4" fill="#d7f36a"/><circle cx="168" cy="77" r="4" fill="#d7f36a"/></svg>}
                {feature.number === "03" && <svg viewBox="0 0 240 132"><path d="M120 28c-26-20-61-12-76-4v80c22-10 50-12 76 5 26-17 54-15 76-5V24c-15-8-50-16-76 4Z" fill="#fff" stroke="#e6b6a8" strokeWidth="2"/><path d="M120 29v80" stroke="#e6b6a8" strokeWidth="2"/><path d="M61 47c17-6 32-5 44 1M61 64c17-6 32-5 44 1M135 48c15-7 29-7 44-2M135 65c15-7 29-7 44-2" stroke="#cf7568" strokeWidth="4" strokeLinecap="round"/><path d="M120 12v-6m-12 11-5-5m29 5 5-5" stroke="#6957e8" strokeWidth="3" strokeLinecap="round"/></svg>}
                {feature.number === "04" && <svg viewBox="0 0 240 132"><path d="M25 105h190" stroke="#cbd48a" strokeWidth="2"/><rect x="43" y="76" width="42" height="29" rx="7" fill="#d7f36a"/><rect x="99" y="54" width="42" height="51" rx="7" fill="#c9eee2"/><rect x="155" y="30" width="42" height="75" rx="7" fill="#6957e8"/><path d="m53 65 48-25 45-8 36-17" fill="none" stroke="#17172b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="m172 15 10-1-2 10" fill="none" stroke="#17172b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="53" cy="65" r="5" fill="#ff8878"/><circle cx="101" cy="40" r="5" fill="#ff8878"/><circle cx="146" cy="32" r="5" fill="#ff8878"/></svg>}
              </div>
              <div className="feature-card-top"><span>{feature.number} / 04</span></div>
              <div className="feature-card-bottom"><h3>{feature.title}</h3><p>{feature.copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="xnet-journey-section" id="journey">
        <div className="xnet-journey-top"><div><div className="xnet-section-tag"><span>03</span> AT A GLANCE</div><h2>From what you know, do or love <em className="emphasized">to a global community.</em></h2></div><p>Discover communities that matter to you, build one or more around your expertise, and create opportunities to grow and offer more through optional premium experiences.</p></div>
        <div className="xnet-journey-list">
          {journey.map((step, index) => (
            <article className="xnet-journey-step" key={step.number}>
              <span className="journey-number">{step.number}</span><span className="journey-node">{index === 4 ? "✦" : "↗"}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><span className="journey-index">{index === 4 ? "CREATE MORE VALUE" : "THE NEXT STEP"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="xnet-community-section" id="communities">
        <div className="xnet-section-heading">
          <div><div className="xnet-section-tag"><span>04</span> XNET COMMUNITIES START WITH YOU</div><h2>What you know,<br /><em>what you do, what you love.</em></h2></div>
          <p>Every skill, interest and perspective has the potential to bring people together. Explore the many areas where people can share knowledge, exchange ideas and build communities on Xnet.</p>
        </div>
        <div className="xnet-community-grid">
          {communityExamples.map((item) => (
            <article className={`xnet-community-card ${item.tone}`} key={item.name}>
              <div className="community-card-image" role="img" aria-label={item.imageLabel}>
                <span className="community-image-placeholder" aria-hidden="true" />
              </div>
              <div className="community-card-copy">
                <small>{item.category}</small>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
              </div>
              <span className="community-card-corner" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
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
