"use client";

/**
 * Qwen design markup — structural port of the reference HTML.
 * Interactions are initialized by SiteRuntime.
 */
export function QwenMarkup() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="grain" aria-hidden="true"></div>
      <div className="ambient" aria-hidden="true"><i className="a1"></i><i className="a2"></i></div>
      <div className="scroll-progress" aria-hidden="true"><i id="progressBar"></i></div>
      <div className="cursor" id="cursor" aria-hidden="true">
        <span className="cursor-ring" id="cursorRing"><span className="cursor-label">VIEW</span></span>
        <span className="cursor-dot" id="cursorDot"></span>
      </div>
      
      
      <div className="loader" id="loader" aria-hidden="true">
        <div className="loader-stage">
          <svg className="loader-symbol" viewBox="0 0 170 170" aria-hidden="true">
            <path className="ls-draw" pathLength="1" d="M20 62 L52 30 H150" />
            <path className="ls-draw" pathLength="1" d="M150 30 V78 L112 116 H84 V150" />
            <path className="ls-draw" pathLength="1" d="M52 84 H100 L124 60" />
          </svg>
          <img className="loader-logo" id="loaderLogo" src="/brand/tecpify-logo.png" alt="" />
          <span className="loader-word" id="loaderWord" style={{ display: "none" }}><span className="lw"><span className="lwi">TEC</span></span><span className="lw"><span className="lwi"><b>PIFY</b></span></span></span>
          <span className="loader-sweep" id="loaderSweep"></span>
        </div>
        <div className="loader-tag" id="loaderTag" aria-hidden="true"></div>
        <button className="loader-skip" id="loaderSkip" type="button">SKIP INTRO</button>
      </div>
      
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="geoGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8C477" /><stop offset="1" stopColor="#A97B2F" /></linearGradient>
          <linearGradient id="geoGrad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8C477" /><stop offset="1" stopColor="#A97B2F" /></linearGradient>
          <linearGradient id="mockGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F1D795" /><stop offset=".5" stopColor="#D6A64C" /><stop offset="1" stopColor="#A97B2F" /></linearGradient>
        </defs>
      </svg>
      
      
      <header className="nav" id="nav">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="Tecpify — Home">
            <img className="brand-img" src="/brand/tecpify-logo.png" alt="Tecpify logo" />
            <span className="brand-fallback" aria-hidden="true">TEC<b>PIFY</b></span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a className="nav-link" href="#home">Home</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#work">Our Work</a>
            <a className="nav-link" href="#pricing">Pricing</a>
            <a className="nav-link" href="#contact">Contact</a>
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Toggle theme">
              <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
              <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" /></svg>
            </button>
            <a className="btn btn-primary nav-cta magnetic" href="#contact">Let's Talk</a>
            <button className="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mobileMenu" aria-label="Open menu"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>
      
      <div className="mobile-menu" id="mobileMenu" aria-hidden="true">
        <nav aria-label="Mobile">
          <a className="m-link" href="#home"><i>01</i>Home</a>
          <a className="m-link" href="#about"><i>02</i>About</a>
          <a className="m-link" href="#services"><i>03</i>Services</a>
          <a className="m-link" href="#work"><i>04</i>Our Work</a>
          <a className="m-link" href="#pricing"><i>05</i>Pricing</a>
          <a className="m-link" href="#contact"><i>06</i>Contact</a>
        </nav>
        <a className="btn btn-primary" href="#contact">Let's Talk</a>
        <button className="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme" title="Toggle theme">
          <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
          <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" /></svg>
        </button>
        <p className="m-tag">INNOVATE. AUTOMATE. GROW.</p>
      </div>
      
      <main id="main">
      
      
      <section className="hero" id="home">
        <div className="hero-film" aria-hidden="true">
          <div className="hero-poster"></div>
        </div>
        <div className="hero-shade" aria-hidden="true"></div>
        <div className="hero-tint" aria-hidden="true"></div>
      
        <div className="container hero-content">
          <p className="kicker hero-kicker">Digital Innovation Agency</p>
          <h1 className="hero-title">
            <span className="line"><span className="w">WE</span><span className="w">BUILD</span></span>
            <span className="line"><span className="w gold-text">DIGITAL</span><span className="w gold-text">EXPERIENCES</span></span>
            <span className="line"><span className="w">THAT</span><span className="w">DRIVE</span><span className="w gold-text">GROWTH.</span></span>
          </h1>
          <div className="hero-underline" aria-hidden="true"></div>
          <p className="hero-sub">From powerful websites to intelligent automation and creative marketing, Tecpify helps ambitious businesses transform ideas into digital success.</p>
          <div className="hero-ctas">
            <a className="btn btn-primary magnetic" href="#services">Explore Our Services <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a className="btn btn-ghost magnetic" href="#contact">Start Your Project</a>
          </div>
        </div>
      </section>
      
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>INNOVATE.<i>◆</i>AUTOMATE.<i>◆</i>GROW.<i>◆</i>TECPIFY<i>◆</i></span>
          <span>INNOVATE.<i>◆</i>AUTOMATE.<i>◆</i>GROW.<i>◆</i>TECPIFY<i>◆</i></span>
          <span>INNOVATE.<i>◆</i>AUTOMATE.<i>◆</i>GROW.<i>◆</i>TECPIFY<i>◆</i></span>
          <span>INNOVATE.<i>◆</i>AUTOMATE.<i>◆</i>GROW.<i>◆</i>TECPIFY<i>◆</i></span>
        </div>
      </div>

      <section className="section" id="about">
        <img className="logo-watermark" src="/brand/tecpify-logo.png" alt="" aria-hidden="true" loading="lazy" />
        <div className="container about-grid">
          <div className="about-copy">
            <p className="kicker" data-reveal>01 — Who We Are</p>
            <h2 className="h2" data-split>WE TURN IDEAS INTO <span className="gold-text">DIGITAL IMPACT.</span></h2>
            <p className="lead" data-reveal>Tecpify is a digital solutions agency helping businesses build a stronger online presence, improve their digital performance, and grow through innovative technology and creative strategies.</p>
            <div className="pillars">
              <div className="pillars-line" aria-hidden="true"><i></i></div>
              <div className="pillar"><span className="p-dot" aria-hidden="true"></span><span className="pillar-num">01 — INNOVATE</span><h3>Innovate</h3><p>We create modern digital experiences that help brands stand out.</p></div>
              <div className="pillar"><span className="p-dot" aria-hidden="true"></span><span className="pillar-num">02 — AUTOMATE</span><h3>Automate</h3><p>We simplify business operations through intelligent digital solutions.</p></div>
              <div className="pillar"><span className="p-dot" aria-hidden="true"></span><span className="pillar-num">03 — GROW</span><h3>Grow</h3><p>We help businesses strengthen their online presence and reach new opportunities.</p></div>
            </div>
          </div>
          <div className="about-visual" aria-hidden="true">
            <div className="about-glow"></div>
            <div className="about-orbit"></div>
            <div className="about-frame">
              <img
                className="about-img"
                src="/assets/about/who-we-are.jpg"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="about-frame-edge"></span>
            </div>
            <div className="about-chip about-chip-a">Innovate</div>
            <div className="about-chip about-chip-b">Automate</div>
            <div className="about-chip about-chip-c">Grow</div>
          </div>
        </div>
      </section>
      
      
      <section className="section" id="services">
        <div className="container">
          <div className="section-head">
            <p className="kicker" data-reveal>02 — What We Do</p>
            <h2 className="h2" data-split>EVERYTHING YOUR BUSINESS <span className="gold-text">NEEDS TO GROW.</span></h2>
            <p className="section-sub" data-reveal>Powerful digital solutions designed to build, optimize, and scale your business.</p>
          </div>
      
          <div className="svc-stackwrap" id="serviceStack">
      
            <article className="svc-card" style={{ ["--i" as string]: 0 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="4" width="19" height="13" rx="1.5" /><path d="M8 21h8M12 17v4" /><path d="m9 8-2.5 2.5L9 13M15 8l2.5 2.5L15 13" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">01</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>Web Development</h3>
                  <p className="svc-desc">We design and develop modern, responsive, high-performance websites that turn visitors into customers.</p>
                  <ul className="svc-feats"><li>Business Websites</li><li>Landing Pages</li><li>E-commerce Websites</li><li>Custom Web Applications</li><li>Website Redesign</li><li>Responsive Development</li></ul>
                  <a className="svc-cta" href="#contact" data-service="web-development">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g className="a-float">
                      <rect x="46" y="38" width="348" height="192" rx="10" fill="#101010" stroke="currentColor" strokeWidth={1.2} />
                      <path className="svc-draw" d="M46 70 H394" stroke="currentColor" strokeWidth={1.2} fill="none" />
                      <circle cx="66" cy="54" r="4.5" fill="currentColor" /><circle cx="82" cy="54" r="4.5" fill="currentColor" opacity=".4" /><circle cx="98" cy="54" r="4.5" fill="currentColor" opacity=".4" />
                      <rect x="70" y="94" width="132" height="12" rx="3" fill="url(#mockGold)" />
                      <rect x="70" y="118" width="176" height="7" rx="3" fill="currentColor" opacity=".35" />
                      <rect x="70" y="132" width="148" height="7" rx="3" fill="currentColor" opacity=".22" />
                      <rect x="70" y="156" width="86" height="26" rx="5" fill="url(#mockGold)" />
                      <rect x="256" y="90" width="112" height="92" rx="7" fill="#0E0E0E" stroke="currentColor" strokeWidth={1} opacity=".85" />
                      <path d="M268 162 L292 134 L312 148 L344 110 L356 120" stroke="url(#mockGold)" strokeWidth={2} fill="none" />
                    </g>
                    <g className="a-float2">
                      <rect x="92" y="208" width="150" height="66" rx="8" fill="#0D0D0D" stroke="currentColor" strokeWidth={1} />
                      <rect x="108" y="224" width="76" height="7" rx="3" fill="currentColor" opacity=".45" />
                      <rect x="108" y="238" width="106" height="6" rx="3" fill="currentColor" opacity=".25" />
                      <rect x="108" y="254" width="52" height="12" rx="3" fill="url(#mockGold)" />
                    </g>
                    <g className="a-float">
                      <rect x="268" y="204" width="98" height="56" rx="8" fill="#0D0D0D" stroke="currentColor" strokeWidth={1} opacity=".85" />
                      <circle cx="292" cy="232" r="11" fill="none" stroke="currentColor" strokeWidth={1.2} />
                      <path d="M312 226h36M312 238h24" stroke="currentColor" strokeWidth={1.2} opacity=".5" />
                    </g>
                  </svg>
                  <img className="svc-img" src="/assets/services/web-development.jpg" alt="Premium black and gold 3D render of floating glass browser interfaces for web development" loading="eager" decoding="async" style={{ objectPosition: "50% 46%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
            <article className="svc-card" style={{ ["--i" as string]: 1 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20.5 20.5-5.3-5.3" /><path d="M7.5 12l2-2 1.5 1.5 2.5-3" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">02</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>SEO Optimization</h3>
                  <p className="svc-desc">Improve your search visibility, attract relevant traffic, and build a stronger presence across search engines.</p>
                  <ul className="svc-feats"><li>Technical SEO</li><li>On-Page SEO</li><li>Off-Page SEO</li><li>Keyword Research</li><li>Content Optimization</li><li>SEO Audits</li></ul>
                  <a className="svc-cta" href="#contact" data-service="seo">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <circle className="a-pulse" cx="112" cy="140" r="34" /><circle className="a-pulse" cx="112" cy="140" r="58" style={{ animationDelay: ".7s" }} /><circle className="a-pulse" cx="112" cy="140" r="82" style={{ animationDelay: "1.4s" }} />
                      <path className="svc-draw" d="m138 166 30 30" strokeWidth={2} />
                      <rect x="228" y="46" width="184" height="212" rx="10" fill="#101010" />
                      <rect x="250" y="68" width="96" height="9" rx="3" fill="currentColor" opacity=".45" stroke="none" />
                      <rect x="250" y="86" width="62" height="7" rx="3" fill="currentColor" opacity=".25" stroke="none" />
                      <path className="svc-draw" d="M250 196 L282 164 L308 180 L344 128 L386 144" stroke="url(#mockGold)" strokeWidth={2.4} />
                      <path className="a-dash" d="M250 216h138" opacity=".45" />
                      <rect x="256" y="228" width="18" height="14" fill="#2A2A2A" stroke="none" /><rect x="284" y="212" width="18" height="30" fill="#4A3B1E" stroke="none" /><rect x="312" y="196" width="18" height="46" fill="url(#mockGold)" stroke="none" /><rect x="340" y="206" width="18" height="36" fill="#6B5426" stroke="none" /><rect x="368" y="184" width="18" height="58" fill="#E8C477" stroke="none" />
                    </g>
                  </svg>
                  <img className="svc-img" src="/assets/services/seo-optimization.jpg" alt="Premium black and gold 3D render of a golden magnifying glass over a rising growth chart for SEO optimization" loading="eager" decoding="async" style={{ objectPosition: "50% 52%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
            <article className="svc-card" style={{ ["--i" as string]: 2 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="13.5" height="14" rx="2" /><path d="m16 10 5.5-3v10L16 14" /><path d="m7.5 9.5 4 2.5-4 2.5z" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">03</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>Video Editing &amp; Production</h3>
                  <p className="svc-desc">Transform ordinary footage into engaging, professional video content that captures attention.</p>
                  <ul className="svc-feats"><li>Promotional Videos</li><li>Social Media Reels</li><li>Product Commercials</li><li>Brand Videos</li><li>Motion Graphics</li><li>Short-Form Video Editing</li></ul>
                  <a className="svc-cta" href="#contact" data-service="video">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <rect x="40" y="30" width="360" height="152" rx="10" fill="#101010" />
                      <path d="M40 138 L146 84 L244 124 L342 66 L400 96 V182 H40 Z" fill="rgba(214,166,76,.08)" stroke="none" />
                      <circle cx="220" cy="106" r="28" stroke="url(#mockGold)" strokeWidth={2} /><path d="M213 93 L235 106 L213 119 Z" fill="url(#mockGold)" stroke="none" />
                      <path className="svc-draw" d="M40 206h360" opacity=".4" />
                      <rect x="40" y="220" width="106" height="18" rx="4" fill="#1A1A1A" /><rect x="154" y="220" width="70" height="18" rx="4" fill="#1A1A1A" /><rect x="232" y="220" width="132" height="18" rx="4" fill="#1A1A1A" />
                      <rect x="40" y="248" width="176" height="12" rx="4" fill="#161616" /><rect x="224" y="248" width="106" height="12" rx="4" fill="#161616" />
                      <g className="a-play"><path d="M74 196v76" stroke="url(#mockGold)" strokeWidth={2} /><path d="M67 196h14l-7 10z" fill="url(#mockGold)" stroke="none" /></g>
                    </g>
                  </svg>
                  <img className="svc-img" src="/assets/services/video-production.jpg" alt="Premium black and gold cinematic render of a golden film strip, play symbol and editing timeline for video production" loading="eager" decoding="async" style={{ objectPosition: "50% 58%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
            <article className="svc-card" style={{ ["--i" as string]: 3 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="12" r="2.5" /><circle cx="17.5" cy="5.5" r="2.5" /><circle cx="17.5" cy="18.5" r="2.5" /><path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">04</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>Social Media Marketing</h3>
                  <p className="svc-desc">Build brand awareness, connect with your audience, and develop a consistent digital presence.</p>
                  <ul className="svc-feats"><li>Social Media Management</li><li>Content Strategy</li><li>Creative Post Design</li><li>Social Media Campaigns</li><li>Content Calendars</li><li>Brand Growth Strategy</li></ul>
                  <a className="svc-cta" href="#contact" data-service="social">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <path className="svc-draw" d="M96 208 L182 108 L278 172 L358 78" />
                      <path className="a-dash" d="M96 208 L278 172 M182 108 L358 78" opacity=".5" />
                      <g className="a-float"><circle cx="96" cy="208" r="26" fill="#101010" /><circle cx="96" cy="208" r="8" fill="url(#mockGold)" stroke="none" /></g>
                      <g className="a-float2"><circle cx="182" cy="108" r="34" fill="#101010" /><circle cx="182" cy="108" r="10" fill="url(#mockGold)" stroke="none" /></g>
                      <g className="a-float"><circle cx="278" cy="172" r="24" fill="#101010" /><circle cx="278" cy="172" r="7" fill="url(#mockGold)" stroke="none" /></g>
                      <g className="a-float2"><circle cx="358" cy="78" r="19" fill="#101010" /><circle cx="358" cy="78" r="6" fill="#E8C477" stroke="none" /></g>
                      <rect x="132" y="240" width="196" height="40" rx="9" fill="#0D0D0D" />
                      <rect x="150" y="253" width="82" height="7" rx="3" fill="currentColor" opacity=".45" stroke="none" />
                      <rect x="150" y="266" width="126" height="6" rx="3" fill="currentColor" opacity=".25" stroke="none" />
                    </g>
                  </svg>
                  <img className="svc-img" src="/assets/services/social-media-marketing.jpg" alt="Premium black and gold 3D render of connected golden network nodes and floating social content cards for social media marketing" loading="eager" decoding="async" style={{ objectPosition: "50% 44%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
            <article className="svc-card" style={{ ["--i" as string]: 4 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 6h6M18 9v6M6 9v6a3 3 0 0 0 3 3h6" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">05</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>Business Automation</h3>
                  <p className="svc-desc">Automate repetitive workflows and streamline business operations with intelligent digital systems.</p>
                  <ul className="svc-feats"><li>Workflow Automation</li><li>AI-Powered Solutions</li><li>Lead Management Automation</li><li>CRM Integrations</li><li>Business Process Automation</li><li>Automated Reporting</li></ul>
                  <a className="svc-cta" href="#contact" data-service="automation">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <path className="svc-draw" d="M74 74 H186 V150 H292 V226 H372" opacity=".45" />
                      <path className="a-flow" d="M74 74 H186 V150 H292 V226 H372" stroke="url(#mockGold)" strokeWidth={1.8} />
                      <path className="a-flow" d="M74 240 H132 V150 H186" opacity=".5" style={{ animationDelay: "1.4s" }} />
                      <rect className="a-pulse" x="52" y="52" width="44" height="44" rx="9" fill="#101010" />
                      <rect className="a-pulse" x="164" y="128" width="44" height="44" rx="9" fill="#101010" style={{ animationDelay: ".8s" }} />
                      <rect className="a-pulse" x="270" y="204" width="44" height="44" rx="9" fill="#101010" style={{ animationDelay: "1.6s" }} />
                      <circle cx="372" cy="226" r="15" fill="#101010" /><circle cx="372" cy="226" r="6" fill="url(#mockGold)" stroke="none" />
                      <circle cx="74" cy="240" r="12" fill="#101010" />
                      <path d="M64 68h20M64 80h13M176 144h20M176 156h13M282 220h20M282 232h13" opacity=".55" />
                    </g>
                  </svg>
                  <img className="svc-img" src="/assets/services/business-automation.jpg" alt="Premium black and gold 3D render of interlocking golden gears, light paths and a robotic arm for business automation" loading="eager" decoding="async" style={{ objectPosition: "50% 50%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
            <article className="svc-card" style={{ ["--i" as string]: 5 }}>
              <div className="svc-shell">
                <div className="svc-info">
                  <div className="svc-head">
                    <span className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5z" /><path d="m3 13.5 9 5 9-5" /><path d="M19.5 2.5v3M18 4h3" /></svg></span>
                    <span className="svc-meta"><span className="svc-num">06</span><span className="svc-tag">Service</span></span>
                  </div>
                  <h3>Digital Solutions</h3>
                  <p className="svc-desc">Get customized digital solutions designed around your business goals and operational needs.</p>
                  <ul className="svc-feats"><li>Digital Strategy</li><li>Website Maintenance</li><li>Third-Party Integrations</li><li>API Integrations</li><li>Digital Consultation</li><li>Custom Solutions</li></ul>
                  <a className="svc-cta" href="#contact" data-service="digital-solutions">Explore Service <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
                <div className="svc-visual">
                  <svg className="svc-svg" viewBox="0 0 440 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                    <g className="a-spin" fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <path className="svc-draw" d="M220 44 L316 98 V206 L220 260 L124 206 V98 Z" />
                      <path d="M220 44 V260 M124 98 L316 206 M316 98 L124 206" opacity=".45" />
                    </g>
                    <g className="a-spinrev" fill="none" stroke="currentColor" strokeWidth={1.2}>
                      <rect x="172" y="104" width="96" height="96" transform="rotate(45 220 152)" fill="rgba(214,166,76,.05)" />
                      <circle cx="220" cy="152" r="38" />
                    </g>
                    <circle className="a-pulse" cx="220" cy="152" r="10" fill="url(#mockGold)" />
                    <circle className="a-pulse" cx="220" cy="44" r="5" fill="#E8C477" style={{ animationDelay: ".6s" }} />
                    <circle className="a-pulse" cx="316" cy="206" r="5" fill="#E8C477" style={{ animationDelay: "1.2s" }} />
                    <circle className="a-pulse" cx="124" cy="206" r="5" fill="#E8C477" style={{ animationDelay: "1.8s" }} />
                  </svg>
                  <img className="svc-img" src="/assets/services/digital-solutions.jpg" alt="Premium black and gold 3D render of layered chamfered gold plates and a glowing lattice core for digital solutions" loading="eager" decoding="async" style={{ objectPosition: "50% 46%" }} />
                  <span className="svc-veil" aria-hidden="true"></span><span className="svc-glint" aria-hidden="true"></span><span className="svc-frame" aria-hidden="true"></span>
                </div>
                <span className="svc-dim" aria-hidden="true"></span><span className="svc-edge" aria-hidden="true"></span>
              </div>
            </article>
      
          </div>
        </div>
      </section>
      
      
      <section className="section" id="process">
        <div className="container">
          <div className="section-head center">
            <p className="kicker" data-reveal>03 — Our Process</p>
            <h2 className="h2" data-split>FROM IDEA TO <span className="gold-text">EXECUTION.</span></h2>
          </div>
          <div className="process-steps">
            <div className="process-line" aria-hidden="true"><i></i></div>
            <div className="p-step"><div className="p-node"><span>01</span></div><svg className="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></svg><h3>Discover</h3><p>We understand your business, goals, and requirements.</p></div>
            <div className="p-step"><div className="p-node"><span>02</span></div><svg className="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19c4-1 5-4 5-7s2-6 6-7" /><circle cx="4" cy="19" r="2" /><circle cx="19" cy="5" r="2" /><path d="M12 12h5M17 12v5" /></svg><h3>Strategize</h3><p>We develop a clear strategy tailored to your objectives.</p></div>
            <div className="p-step"><div className="p-node"><span>03</span></div><svg className="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19 7-7 3 3-7 7-3-3z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="m2 2 7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg><h3>Create</h3><p>Our team builds, designs, and implements your solution.</p></div>
            <div className="p-step"><div className="p-node"><span>04</span></div><svg className="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg><h3>Deliver &amp; Grow</h3><p>We deliver the final solution and help you move forward.</p></div>
          </div>
        </div>
      </section>
      
      
      <section className="section" id="work">
        <div className="container">
          <div className="section-head">
            <p className="kicker" data-reveal>04 — Our Work</p>
            <h2 className="h2" data-split>WORK THAT <span className="gold-text">SPEAKS FOR ITSELF.</span></h2>
            <p className="work-note" data-reveal>Selected concept work below is demonstration material showcasing our capabilities — not completed client projects.</p>
          </div>
          <div className="work-grid">
            <article className="work-card w-a" data-project="aurum">
              <div className="work-media" data-cursor="view" aria-hidden="true">
                <img src="/assets/work/aurum.jpg" alt="" loading="eager" decoding="async" />
              </div>
              <div className="work-info">
                <div className="work-meta"><span className="work-cat">Web Development</span><span className="work-demo">Demo Concept</span></div>
                <h3>Aurum Commerce</h3>
                <p>A conversion-focused e-commerce concept with a refined product experience and performance-first architecture.</p>
                <button className="work-link" data-project="aurum">View Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              </div>
            </article>
      
            <article className="work-card w-b" data-project="vertex">
              <div className="work-media" data-cursor="view" aria-hidden="true">
                <img src="/assets/work/vertex.jpg" alt="" loading="eager" decoding="async" />
              </div>
              <div className="work-info">
                <div className="work-meta"><span className="work-cat">Branding &amp; Creative</span><span className="work-demo">Demo Concept</span></div>
                <h3>Vertex Brand System</h3>
                <p>An identity concept exploring geometric precision, metallic accents, and a modular design language.</p>
                <button className="work-link" data-project="vertex">View Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              </div>
            </article>
      
            <article className="work-card w-c" data-project="pulse">
              <div className="work-media" data-cursor="view" aria-hidden="true">
                <img src="/assets/work/pulse.jpg" alt="" loading="eager" decoding="async" />
              </div>
              <div className="work-info">
                <div className="work-meta"><span className="work-cat">Video Production</span><span className="work-demo">Demo Concept</span></div>
                <h3>Pulse Launch Film</h3>
                <p>A cinematic product launch edit concept with motion graphics, sound design, and social-first formats.</p>
                <button className="work-link" data-project="pulse">View Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              </div>
            </article>
      
            <article className="work-card w-d" data-project="northbeam">
              <div className="work-media" data-cursor="view" aria-hidden="true">
                <img src="/assets/work/northbeam.jpg" alt="" loading="eager" decoding="async" />
              </div>
              <div className="work-info">
                <div className="work-meta"><span className="work-cat">Digital Marketing</span><span className="work-demo">Demo Concept</span></div>
                <h3>Northbeam Social Campaign</h3>
                <p>A data-driven content campaign concept built for reach, engagement, and measurable brand growth.</p>
                <button className="work-link" data-project="northbeam">View Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              </div>
            </article>
          </div>
        </div>
      </section>
      
      
      <section className="section" id="pricing">
        <div className="container">
          <div className="section-head center">
            <p className="kicker" data-reveal>05 — Pricing</p>
            <h2 className="h2" data-split>INVEST IN YOUR <span className="gold-text">DIGITAL GROWTH.</span></h2>
            <p className="section-sub" data-reveal>Flexible solutions designed for businesses at every stage.</p>
          </div>
          <div className="pricing-grid">
            <article className="price-card">
              <span className="price-index">Package 01</span><h3>Starter Website</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="499">499</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Up to 5 Pages</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Responsive Design</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Modern UI/UX</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Contact Form</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Basic On-Page SEO</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Basic Performance Optimization</li>
              </ul>
              <a className="btn btn-ghost magnetic" href="#contact" data-service="web-development" data-package="Starter Website">Get Started</a>
            </article>
            <article className="price-card popular">
              <span className="popular-badge">Most Popular</span>
              <span className="price-index">Package 02</span><h3>Business Website</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="899">899</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Up to 10 Pages</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Premium UI/UX</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Responsive Development</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>SEO-Friendly Structure</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Contact &amp; Lead Forms</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Performance Optimization</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Basic Integrations</li>
              </ul>
              <a className="btn btn-primary magnetic" href="#contact" data-service="web-development" data-package="Business Website">Get Started</a>
            </article>
            <article className="price-card">
              <span className="price-index">Package 03</span><h3>SEO Growth</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="299">299</span><span className="per"> / month</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Technical SEO Audit</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Keyword Research</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>On-Page SEO</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Content Recommendations</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Monthly Performance Report</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>SEO Improvements</li>
              </ul>
              <a className="btn btn-ghost magnetic" href="#contact" data-service="seo" data-package="SEO Growth">Get Started</a>
            </article>
            <article className="price-card">
              <span className="price-index">Package 04</span><h3>Social Media Management</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="399">399</span><span className="per"> / month</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Social Media Strategy</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>12 Monthly Posts</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>8 Short-Form Videos</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Creative Design</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Content Calendar</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Monthly Reporting</li>
              </ul>
              <a className="btn btn-ghost magnetic" href="#contact" data-service="social" data-package="Social Media Management">Get Started</a>
            </article>
            <article className="price-card">
              <span className="price-index">Package 05</span><h3>Video Production</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="149">149</span><span className="per"> / video</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Professional Video Editing</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Motion Graphics</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Color Grading</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Sound Design</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Social Media Formatting</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Revisions</li>
              </ul>
              <a className="btn btn-ghost magnetic" href="#contact" data-service="video" data-package="Video Production">Get Started</a>
            </article>
            <article className="price-card">
              <span className="price-index">Package 06</span><h3>Business Automation</h3><span className="price-from">Starting at</span>
              <div className="price gold-text"><span className="cur">$</span><span className="price-val" data-value="499">499</span></div>
              <ul className="price-features">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Workflow Analysis</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Automation Setup</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Third-Party Integrations</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Lead Automation</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Basic Testing</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 7" /></svg>Documentation</li>
              </ul>
              <a className="btn btn-ghost magnetic" href="#contact" data-service="automation" data-package="Business Automation">Get Started</a>
            </article>
          </div>
          <p className="pricing-note" data-reveal>Final pricing depends on project scope and requirements.</p>
        </div>
      </section>
      
      
      <section className="section" id="why">
        <div className="container">
          <div className="section-head">
            <p className="kicker" data-reveal>06 — Why Tecpify</p>
            <h2 className="h2" data-split>WHY BUSINESSES <span className="gold-text">CHOOSE TECPIFY.</span></h2>
          </div>
          <div className="why-grid">
            <div className="why-card"><span className="sweep" aria-hidden="true"></span><div className="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M7 3h10l4 6-9 12L3 9l4-6z" /><path d="M3 9h18M12 21 8.5 9l2-6M12 21l3.5-12-2-6" /></svg></div><div><span className="why-num">01 — QUALITY FIRST</span><h3>Quality First</h3><p>We focus on quality, performance, and attention to detail.</p></div></div>
            <div className="why-card"><span className="sweep" aria-hidden="true"></span><div className="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="7" width="10" height="10" rx="1.5" /><rect x="10.5" y="10.5" width="3" height="3" /><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4" /></svg></div><div><span className="why-num">02 — MODERN TECHNOLOGY</span><h3>Modern Technology</h3><p>We use modern tools and technologies to deliver effective digital solutions.</p></div></div>
            <div className="why-card"><span className="sweep" aria-hidden="true"></span><div className="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></svg></div><div><span className="why-num">03 — CLIENT-FOCUSED APPROACH</span><h3>Client-Focused Approach</h3><p>Every project is designed around the client's actual business goals.</p></div></div>
            <div className="why-card"><span className="sweep" aria-hidden="true"></span><div className="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 9 9" /><path d="M21 3v6h-6" /></svg></div><div><span className="why-num">04 — LONG-TERM PARTNERSHIP</span><h3>Long-Term Partnership</h3><p>We believe in building lasting relationships, not just delivering projects.</p></div></div>
          </div>
        </div>
      </section>
      
      
      <section className="section" id="testimonials">
        <div className="container">
          <div className="section-head center">
            <p className="kicker" data-reveal>07 — Testimonials</p>
            <h2 className="h2" data-split>WHAT OUR <span className="gold-text">CLIENTS SAY.</span></h2>
          </div>
          <div className="t-slider" id="tSlider" data-reveal role="group" aria-roledescription="carousel" aria-label="Client testimonials">
            <div className="t-viewport" id="tViewport">
              <span className="t-quote" id="tQuote" aria-hidden="true">&ldquo;</span>
              <div className="t-track" id="tTrack">
                <figure className="t-slide active" aria-label="Testimonial 1 of 3">
                  <span className="t-badge">Placeholder</span>
                  <div className="t-stars" aria-label="5 out of 5 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg></div>
                  <blockquote>“Tecpify transformed our online presence. The new website is fast, elegant, and built to convert — exactly what our brand needed.”</blockquote>
                  <figcaption><span className="t-name">Sarah Mitchell</span><span className="t-role">Marketing Director — Sample Client Co.</span></figcaption>
                </figure>
                <figure className="t-slide" aria-label="Testimonial 2 of 3">
                  <span className="t-badge">Placeholder</span>
                  <div className="t-stars" aria-label="5 out of 5 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg></div>
                  <blockquote>“Their automation work saved our team hours every single week. Clear communication, clean execution, and real business impact.”</blockquote>
                  <figcaption><span className="t-name">David Chen</span><span className="t-role">Operations Lead — Example Ventures</span></figcaption>
                </figure>
                <figure className="t-slide" aria-label="Testimonial 3 of 3">
                  <span className="t-badge">Placeholder</span>
                  <div className="t-stars" aria-label="5 out of 5 stars"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" /></svg></div>
                  <blockquote>“From strategy to delivery, the process was seamless. Tecpify feels like an extension of our own team — a true long-term partner.”</blockquote>
                  <figcaption><span className="t-name">Amara Okafor</span><span className="t-role">Founder — Demo Brand Studio</span></figcaption>
                </figure>
              </div>
            </div>
            <div className="t-progress" aria-hidden="true"><i id="tBar"></i></div>
            <div className="t-controls">
              <div className="t-arrows">
                <button className="t-arrow" id="tPrev" aria-label="Previous testimonial"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button>
                <button className="t-arrow" id="tNext" aria-label="Next testimonial"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
              </div>
              <div className="t-dots" id="tDots" aria-label="Choose testimonial"></div>
              <span className="t-count" id="tCount" aria-live="polite">01 / 03</span>
            </div>
          </div>
          <p className="t-note">Testimonials shown are placeholders for layout preview. Verified client reviews will be published here.</p>
        </div>
      </section>
      
      
      <section className="section" id="faq">
        <div className="container">
          <div className="section-head center">
            <p className="kicker" data-reveal>08 — FAQ</p>
            <h2 className="h2" data-split>FREQUENTLY ASKED <span className="gold-text">QUESTIONS.</span></h2>
          </div>
          <div className="faq-list" data-reveal-group>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">What services does Tecpify offer?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>We offer six core services: Web Development, SEO Optimization, Video Editing &amp; Production, Social Media Marketing, Business Automation, and custom Digital Solutions. Each can be purchased individually or combined into a complete growth package.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">How much does a website cost?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Starter websites begin at $499 and business websites at $899. Final pricing depends on project scope, number of pages, integrations, and functionality. See our pricing section for illustrative starting prices, or contact us for a tailored quote.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">How long does a typical project take?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Most website projects take 1–3 weeks depending on scope and content readiness. Larger custom applications and automation systems are scheduled after a discovery call. Ongoing services like SEO and social media run on monthly cycles.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">Do you provide ongoing website maintenance?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Yes. Website maintenance is part of our Digital Solutions service — including updates, performance monitoring, backups, and content changes — so your site stays fast, secure, and current after launch.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">Can I purchase individual services?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Absolutely. Every service and package is available individually. You can start with a single video, an SEO audit, or one automation workflow, then scale up as your needs grow.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">Do you work with international clients?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Yes — we work remotely with clients worldwide. Our process is built for async communication across time zones, with clear milestones, regular updates, and scheduled calls when needed.</p></div></div></div>
            <div className="faq-item"><button className="faq-q" aria-expanded="false">How can I start a project with Tecpify?<span className="fx" aria-hidden="true"></span></button><div className="faq-a"><div className="faq-a-inner"><p>Simply fill out the project inquiry form below or click any “Let's Talk” button. Tell us about your goals, and we'll get back to you within 24–48 hours with next steps and a tailored recommendation.</p></div></div></div>
          </div>
        </div>
      </section>
      
      
      <section className="cta-section" id="cta">
        <div className="cta-glow" aria-hidden="true"></div>
        <div className="cta-rays" aria-hidden="true"></div>
        <canvas id="ctaCanvas" aria-hidden="true"></canvas>
        <svg className="cta-geo" viewBox="0 0 600 600" aria-hidden="true">
          <path className="draw" pathLength="1" d="M60 200 L160 100 H540" />
          <path className="draw" pathLength="1" d="M540 100 V260 L410 390 H300 V510" />
          <path className="draw" pathLength="1" d="M200 280 H350 L440 190" />
          <path className="draw" pathLength="1" d="M120 420 L200 340 H300" />
          <rect x="470" y="440" width="12" height="12" transform="rotate(45 476 446)" fill="#D6A64C" opacity=".7" />
          <rect x="110" y="120" width="9" height="9" transform="rotate(45 114 124)" fill="#E8C477" opacity=".6" />
        </svg>
        <div className="container cta-inner">
          <p className="kicker" data-reveal style={{ justifyContent: "center" }}>Your Next Stage Starts Here</p>
          <h2 className="h2" data-split>READY TO BUILD <span className="gold-text">SOMETHING GREAT?</span></h2>
          <p data-reveal>Let's transform your ideas into powerful digital experiences. Your next stage of growth starts here.</p>
          <div className="cta-buttons" data-reveal>
            <a className="btn btn-primary magnetic" href="#contact">Start Your Project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a className="btn btn-ghost magnetic" href="#contact">Contact Our Team</a>
          </div>
          <div className="cta-bridge" aria-hidden="true"><i></i><b></b></div>
        </div>
      </section>
      
      
      <section className="section" id="contact">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="kicker" data-reveal>09 — Contact</p>
            <h2 className="h2" data-split>LET'S TALK ABOUT YOUR <span className="gold-text">NEXT PROJECT.</span></h2>
            <p data-reveal>Tell us where you want to go — we'll map the digital route to get you there.</p>
            <div className="c-items" data-reveal-group>
              <div className="c-item"><span className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span><div><small>Business Email</small><a href="mailto:hello@tecpify.com">hello@tecpify.com</a></div></div>
              <div className="c-item"><span className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg></span><div><small>WhatsApp</small><a href="https://wa.me/000000000000" target="_blank" rel="noopener">+00 000 000 0000</a></div></div>
              <div className="c-item"><span className="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3z" /></svg></span><div><small>Location</small><span className="val">Working worldwide — remote first</span></div></div>
            </div>
            <div className="socials" data-reveal>
              <a href="#" aria-label="LinkedIn (add profile URL)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v5M8 8v.01M12 16v-5" /><path d="M12 13c0-1.5 1-2.5 2.5-2.5S17 11.5 17 13v3" /></svg></a>
              <a href="#" aria-label="Instagram (add profile URL)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" /></svg></a>
              <a href="#" aria-label="X (add profile URL)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round"><path d="M4 4l16 16M20 4L4 20" /></svg></a>
              <a href="#" aria-label="YouTube (add channel URL)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="3" /><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" /></svg></a>
            </div>
            <p className="c-response" data-reveal>We typically respond within 24–48 hours.</p>
          </div>
      
          <form className="contact-form" id="contactForm" noValidate>
            <div className="form-row">
              <div className="field"><label htmlFor="f-name">Full Name <b>*</b></label><input id="f-name" name="name" type="text" placeholder="John Carter" autoComplete="name" required /><small className="f-err">Please enter your full name.</small></div>
              <div className="field"><label htmlFor="f-email">Email Address <b>*</b></label><input id="f-email" name="email" type="email" placeholder="john@company.com" autoComplete="email" required /><small className="f-err">Please enter a valid email address.</small></div>
            </div>
            <div className="form-row">
              <div className="field"><label htmlFor="f-company">Company Name</label><input id="f-company" name="company" type="text" placeholder="Company Ltd." autoComplete="organization" /><small className="f-err"></small></div>
                <div className="field"><label htmlFor="f-service">Select a Service <b>*</b></label>
                  <select id="f-service" name="service" required defaultValue="">
                    <option value="" disabled>Choose a service</option>
                    <option value="web-development">Web Development</option><option value="seo">SEO Optimization</option>
                    <option value="video">Video Editing &amp; Production</option><option value="social">Social Media Marketing</option>
                    <option value="automation">Business Automation</option><option value="digital-solutions">Digital Solutions</option>
                    <option value="other">Other / Not sure yet</option>
                  </select><small className="f-err">Please select a service.</small></div>
              </div>
            <div className="field"><label htmlFor="f-budget">Project Budget</label>
              <select id="f-budget" name="budget" defaultValue=""><option value="" disabled>Select a range (optional)</option><option>Under $500</option><option>$500 – $1,000</option><option>$1,000 – $5,000</option><option>$5,000+</option><option>Not sure yet</option></select><small className="f-err"></small></div>
            <div className="field"><label htmlFor="f-details">Project Details <b>*</b></label><textarea id="f-details" name="details" placeholder="Tell us about your project, goals, and timeline..." required></textarea><small className="f-err">Please share a few details (at least 10 characters).</small></div>
            <div className="hp-field" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
            <button className="btn btn-primary form-submit" type="submit" id="formSubmit">Send Project Inquiry <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
            <div className="form-status" id="formStatus" role="status" aria-live="polite"></div>
          </form>
        </div>
      </section>
      </main>
      
      
      <footer className="footer">
        <div className="container">
          <div className="footer-line" aria-hidden="true"><i></i></div>
          <div className="footer-grid" data-reveal-group>
            <div className="footer-brand">
              <img className="brand-img" src="/brand/tecpify-logo.png" alt="Tecpify logo" loading="lazy" />
              <span className="brand-fallback" aria-hidden="true" style={{ fontSize: "1.4rem", marginBottom: "1.2rem" }}>TEC<b>PIFY</b></span>
              <p className="footer-tag">INNOVATE. AUTOMATE. GROW.</p>
              <p>A digital solutions and creative technology agency helping ambitious businesses build, optimize, and scale their digital presence.</p>
              <div className="socials">
                <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v5M8 8v.01M12 16v-5" /><path d="M12 13c0-1.5 1-2.5 2.5-2.5S17 11.5 17 13v3" /></svg></a>
                <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" /></svg></a>
                <a href="#" aria-label="X"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round"><path d="M4 4l16 16M20 4L4 20" /></svg></a>
                <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="3" /><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" /></svg></a>
              </div>
            </div>
            <div className="footer-col"><h4>Quick Links</h4><ul><li><a href="#home">Home</a></li><li><a href="#about">About</a></li><li><a href="#work">Our Work</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact</a></li></ul></div>
            <div className="footer-col"><h4>Our Services</h4><ul><li><a href="#services">Web Development</a></li><li><a href="#services">SEO Optimization</a></li><li><a href="#services">Video Production</a></li><li><a href="#services">Social Media Marketing</a></li><li><a href="#services">Business Automation</a></li><li><a href="#services">Digital Solutions</a></li></ul></div>
            <div className="footer-col"><h4>Contact</h4><ul className="f-contact"><li>hello@tecpify.com</li><li>WhatsApp: +00 000 000 0000</li><li>Worldwide — remote first</li><li>Response within 24–48h</li></ul></div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Tecpify. All Rights Reserved.</p>
            <a className="to-top" href="#home">Back to top <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></a>
          </div>
        </div>
      </footer>
      
      
      <dialog className="project-modal" id="projectModal" data-lenis-prevent aria-labelledby="modalTitle">
        <button className="modal-close" id="modalClose" aria-label="Close project details">✕</button>
        <div className="modal-media" id="modalMedia" aria-hidden="true"></div>
        <div className="modal-body">
          <span className="work-cat" id="modalCat"></span>
          <h3 id="modalTitle"></h3>
          <p id="modalDesc"></p>
          <div className="modal-scope" id="modalScope"></div>
          <p className="modal-demo-note">This is a demonstration concept created to showcase our capabilities — not a completed client project.</p>
          <button className="btn btn-primary" id="modalCta">Build Something Like This <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        </div>
      </dialog>
    </>
  );
}
