"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function Arrow() {
  return <span aria-hidden="true" className="xnet-arrow">↗</span>;
}

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`xnet-header${isScrolled ? " is-scrolled" : ""}`}>
      <Link className="xnet-brand" href="/" aria-label="Xnet home">
        <img className="xnet-brand-image" src="/logo.png" alt="Xnet" />
      </Link>
      <div className="xnet-header-actions">
        <Link className="xnet-signin" href="/login">Sign in</Link>
        <Link className="xnet-button xnet-button-dark xnet-button-nav" href="/signup">Join Xnet <Arrow /></Link>
      </div>
    </header>
  );
}
