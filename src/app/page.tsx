import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Main navigation">
        <Link className="wordmark" href="/" aria-label="Xnet home"><span className="wordmark-mark">x</span>net</Link>
        <div className="home-actions"><Link className="text-button" href="/login">Sign in</Link><Link className="primary-button home-signup" href="/signup">Create account</Link></div>
      </nav>
      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">COMMUNITIES, WITHOUT BARRIERS</p>
        <h1 id="hero-title">Find your people.<br /><span>Grow together.</span></h1>
        <p className="hero-copy">Xnet brings people together around shared interests, knowledge and experience. Join communities, take part in the conversation and discover more ways to learn and grow.</p>
        <p className="principle">Community participation is free. Premium experiences are always optional.</p>
        <div className="hero-footer"><span className="status-dot" aria-hidden="true" /><span>Building the foundations of Xnet</span></div>
      </section>
      <footer className="footer"><span>Xnet</span><span>A Globe Technologies product · Globe Software Division</span></footer>
    </main>
  );
}
