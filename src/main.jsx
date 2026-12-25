import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Bot, Sparkles, Menu, X, ArrowUpRight, ShieldCheck, Zap, Gift,
  Link2, CheckCircle2, Copy, LayoutDashboard, Users, Settings,
  ExternalLink, ChevronRight, CircleHelp, LockKeyhole, Crown, Globe,
  Send, Rocket, Activity, Plus, Search, LogOut, Check, AlertCircle
} from 'lucide-react';
import './styles.css';

const CONFIG = {
  brand: 'Zoza',
  xHandle: '@zoza_0X',
  xProfile: 'https://x.com/zoza_0X',
  claudeOfferUrl: 'https://claude.com/contact-sales/claude-for-oss',
  chatgptOfferUrl: 'https://chatgpt.com/?promo_campaign=plus-1-month-free&mweb_fallback=1#pricing'
};

function App() {
  const [page, setPage] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [postUrl, setPostUrl] = useState('');
  const [step, setStep] = useState(1);
  const [notice, setNotice] = useState('');
  const [followed, setFollowed] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [adminTab, setAdminTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const validPost = /^https?:\/\/(www\.)?(x\.com|twitter\.com)\/.+\/status\/\d+/i.test(postUrl.trim());

  const navigate = (next) => {
    setPage(next);
    setMobileOpen(false);
    setNotice('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitPost = (e) => {
    e.preventDefault();
    const value = postUrl.trim();

    if (!validPost) {
      setNotice('Please paste a valid public X post URL (x.com/.../status/...).');
      return;
    }

    if (!/https?:\/\/(www\.)?(x\.com|twitter\.com)\/zoza_0X\/status\/\d+/i.test(value)) {
      setNotice('Please paste a public post link from @zoza_0X.');
      return;
    }

    setSubmittedUrl(value);
    setStep(3);
    setNotice('');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + '/gate/free-ai');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setNotice('Copy is not available in this browser. Copy the page URL from your address bar.');
    }
  };

  const NavButton = ({ id, children }) => (
    <button
      className={`nav-link ${page === id ? 'active' : ''}`}
      onClick={() => navigate(id)}
    >
      {children}
    </button>
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')} aria-label="Zoza home">
          <span className="brand-mark"><Bot size={22}/></span>
          <span>Zoza<span className="brand-accent">.</span></span>
        </button>

        <nav className="desktop-nav">
          <NavButton id="home">Systems</NavButton>
          <NavButton id="email">Email Engine</NavButton>
          <NavButton id="skills">Free Skills</NavButton>
          <NavButton id="plans">Free AI Plans</NavButton>
          <NavButton id="gate">Create Gate</NavButton>
          <NavButton id="docs">Setup Docs</NavButton>
          <NavButton id="catalog">Catalog</NavButton>
        </nav>

        <div className="top-actions">
          <button className="outline-btn" onClick={() => navigate('portal')}>
            <Users size={15}/> User Portal
          </button>

          <button className="outline-btn admin-btn" onClick={() => navigate('admin')}>
            <ShieldCheck size={15}/> Admin Builder
          </button>

          <button className="join-btn" onClick={() => navigate('plans')}>
            <Sparkles size={16}/> Join · Free
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X/> : <Menu/>}
        </button>
      </header>

      {mobileOpen && (
        <div className="mobile-panel">
          {['home','email','skills','plans','gate','docs','catalog','portal','admin'].map(p => (
            <button key={p} onClick={() => navigate(p)}>
              {p === 'home' ? 'Systems' : p[0].toUpperCase()+p.slice(1)}
            </button>
          ))}
        </div>
      )}

      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="eyebrow">
              <span className="live-dot"/> YOUR AI WORKSPACE · BUILT BY ZOZA
            </div>

            <h1>
              Build more with<br/>
              <span>AI that works for you.</span>
            </h1>

            <p className="hero-copy">
              A simple hub for AI tools, useful resources and community offers.
              Explore what’s available and get started in a few clicks.
            </p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={() => navigate('plans')}>
                Explore free AI plans <ArrowUpRight size={17}/>
              </button>

              <button className="secondary-btn" onClick={() => navigate('docs')}>
                How it works <ChevronRight size={17}/>
              </button>
            </div>

            <div className="hero-proof">
              <span><ShieldCheck size={15}/> Clear instructions</span>
              <span><Zap size={15}/> Quick setup</span>
              <span><Globe size={15}/> Open access</span>
            </div>

            <div className="hero-orb orb-one"/>
            <div className="hero-orb orb-two"/>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon"><Gift/></span>
              <strong>AI offers</strong>
              <small>Discover available promotions</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon"><Link2/></span>
              <strong>Simple link flow</strong>
              <small>Submit a public post URL</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon"><LockKeyhole/></span>
              <strong>Privacy first</strong>
              <small>No account passwords requested</small>
            </div>

            <div className="stat-card">
              <span className="stat-icon"><Rocket/></span>
              <strong>Made for creators</strong>
              <small>Your tools, in one place</small>
            </div>
          </section>

          <section className="section-wrap">
            <div className="section-heading">
              <div>
                <div className="eyebrow">EXPLORE ZOZA</div>
                <h2>Everything in one place</h2>
              </div>

              <button className="text-link" onClick={() => navigate('catalog')}>
                View catalog <ArrowUpRight size={16}/>
              </button>
            </div>

            <div className="feature-grid">
              <Feature
                icon={<Gift/>}
                title="Free AI Plans"
                text="Browse offers and follow the instructions to access eligible promotions."
                action={() => navigate('plans')}
              />

              <Feature
                icon={<Link2/>}
                title="Create Gate"
                text="Set up a simple two-step link submission experience for your campaign."
                action={() => navigate('gate')}
              />

              <Feature
                icon={<LayoutDashboard/>}
                title="User Portal"
                text="A clean place for visitors to review the status of their submissions."
                action={() => navigate('portal')}
              />
            </div>
          </section>

          <Footer navigate={navigate}/>
        </main>
      )}

      {page === 'plans' && (
        <main className="page-main">
          <div className="page-intro">
            <div className="eyebrow">FREE AI PLANS · OFFERS</div>
            <h1>Discover AI plans</h1>
            <p>
              Explore the resources below. Availability and eligibility are
              determined by each official provider.
            </p>
          </div>

          <div className="plans-grid">
            <PlanCard
              icon="✦"
              title="GPT-6.3 Astra"
              subtitle="Free for 1 month"
              detail="Open the official ChatGPT offer page to review eligibility and redemption."
              tag="Free for 1 month"
              onClick={() => window.open(CONFIG.chatgptOfferUrl, '_blank')}
            />

            <PlanCard
              icon="C"
              title="Claude Ultra"
              subtitle="Claude for OSS"
              detail="Open the official Claude page to review the current offer and eligibility."
              tag="Official offer link"
              onClick={() => window.open(CONFIG.claudeOfferUrl, '_blank')}
            />
          </div>

          <div className="notice-box">
            <ShieldCheck size={19}/>
            <div>
              <b>Stay safe</b>
              <p>
                Zoza does not ask for your AI account password, X password,
                payment details or API keys. Only use redemption links from official providers.
              </p>
            </div>
          </div>

          <div className="center-cta">
            <h2>Have a campaign post?</h2>
            <p>Submit its public X link to continue through the demo gate.</p>
            <button className="primary-btn" onClick={() => navigate('gate')}>
              Open link gate <ArrowUpRight size={16}/>
            </button>
          </div>

          <Footer navigate={navigate}/>
        </main>
      )}

      {page === 'gate' && (
        <main className="gate-main redesigned-gate">
          <div className="gate-brandline">
            <span>𝕏</span> <b>{CONFIG.xHandle}</b>
          </div>

          <div className="gate-intro redesigned-intro">
            <div className="eyebrow">
              A DROP FROM {CONFIG.xHandle}
            </div>

            <h1>
              Free AI and tools<br/>
              <span>for everyone.</span>
            </h1>

            <p>
              Follow {CONFIG.xHandle} on X, then paste any {CONFIG.xHandle}
              post link to unlock 2 official AI offers.
            </p>
          </div>

          <div className="gate-card redesigned-card">
            <div className="progress-lines">
              <span className={step >= 1 ? 'on' : ''}></span>
              <span className={step >= 2 ? 'on' : ''}></span>
              <span className={step >= 3 ? 'on' : ''}></span>
            </div>

            {step === 1 && (
              <section className="gate-step">
                <div className="step-kicker">STEP 1 OF 3</div>

                <h2>Follow {CONFIG.xHandle}</h2>

                <p>
                  Follow {CONFIG.xHandle} on X first.
                  Then come back here for Step 2.
                </p>

                <button
                  className="gate-black-btn"
                  onClick={() =>
                    window.open(
                      CONFIG.xProfile,
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                >
                  follow {CONFIG.xHandle} ↗
                </button>

                <button
                  className="gate-black-btn secondary-gate-btn"
                  onClick={() => {
                    setFollowed(true);
                    setStep(2);
                    setNotice('');
                  }}
                >
                  I followed · continue
                </button>
              </section>
            )}

            {step === 2 && (
              <section className="gate-step">
                <div className="step-kicker">STEP 2 OF 3</div>

                <h2>Paste a post link</h2>

                <p>
                  Paste any public post link from {CONFIG.xHandle}.
                  Pick a post, copy its link, then paste it below.
                </p>

                <form onSubmit={submitPost}>
                  <input
                    className="simple-url-input"
                    value={postUrl}
                    onChange={e => setPostUrl(e.target.value)}
                    placeholder="https://x.com/zoza_0X/status/..."
                  />

                  <button className="gate-black-btn" type="submit">
                    unlock the offers
                  </button>
                </form>

                {notice && (
                  <div className="inline-notice">
                    <AlertCircle size={15}/>{notice}
                  </div>
                )}
              </section>
            )}

            {step === 3 && (
              <section className="gate-step unlocked-step">
                <div className="step-kicker">STEP 3 OF 3</div>

                <h2>✓ Unlocked. Thanks for the follow!</h2>

                <p>
                  Pick an offer below. Each one opens the official provider page,
                  where you can review eligibility and apply.
                </p>

                <div className="offer-list">
                  <PlanCard
                    icon="✦"
                    title="GPT-6.3 Astra"
                    subtitle="Free for 1 month"
                    detail="Open the official ChatGPT offer page to review eligibility and redemption."
                    tag="1 month free"
                    onClick={() =>
                      window.open(
                        CONFIG.chatgptOfferUrl,
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                  />

                  <PlanCard
                    icon="C"
                    title="Claude Ultra"
                    subtitle="Claude for OSS"
                    detail="Open the official Claude page to review the current offer and eligibility."
                    tag="Official offer"
                    onClick={() =>
                      window.open(
                        CONFIG.claudeOfferUrl,
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                  />
                </div>

                <div className="gate-note">
                  Your submitted post: <span>{submittedUrl}</span>
                </div>
              </section>
            )}

            <div className="privacy-note">
              <LockKeyhole size={14}/>
              Never enter your X or AI account password here.
            </div>
          </div>

          <Footer navigate={navigate}/>
        </main>
      )}

      {page === 'portal' && (
        <main className="page-main narrow">
          <div className="page-intro">
            <div className="eyebrow">USER PORTAL</div>
            <h1>Your Zoza portal</h1>
            <p>A lightweight preview of the visitor dashboard.</p>
          </div>

          <div className="portal-card">
            <div className="portal-head">
              <div className="avatar large">Z</div>

              <div>
                <b>Welcome to Zoza</b>
                <small>Guest account · Demo mode</small>
              </div>

              <span className="status-tag">Guest</span>
            </div>

            <div className="portal-metrics">
              <div>
                <small>Submissions</small>
                <strong>0</strong>
              </div>

              <div>
                <small>Unlocked offers</small>
                <strong>0</strong>
              </div>

              <div>
                <small>Account status</small>
                <strong className="green-text">Active</strong>
              </div>
            </div>

            <div className="empty-state">
              <div className="empty-icon"><Link2/></div>
              <b>No submissions yet</b>
              <p>Start by submitting a public X post link.</p>

              <button className="primary-btn" onClick={() => navigate('gate')}>
                Create submission <ArrowUpRight size={16}/>
              </button>
            </div>
          </div>

          <Footer navigate={navigate}/>
        </main>
      )}

      {page === 'admin' && (
        <main className="page-main">
          <div className="page-intro">
            <div className="eyebrow">ADMIN BUILDER · PREVIEW</div>
            <h1>Workspace overview</h1>
            <p>
              Demo dashboard for configuring your Zoza website.
              This page is not protected by authentication.
            </p>
          </div>

          <div className="admin-layout">
            <aside className="admin-side">
              {[
                ['overview','Overview',<Activity/>],
                ['campaigns','Campaigns',<Gift/>],
                ['users','Users',<Users/>],
                ['settings','Settings',<Settings/>]
              ].map(([id,label,icon]) => (
                <button
                  key={id}
                  className={adminTab===id?'selected':''}
                  onClick={()=>setAdminTab(id)}
                >
                  {icon}{label}
                </button>
              ))}
            </aside>

            <div className="admin-content">
              {adminTab==='overview' && (
                <>
                  <div className="admin-welcome">
                    <div>
                      <span className="eyebrow">GOOD TO SEE YOU</span>
                      <h2>Zoza dashboard</h2>
                      <p>Your website at a glance.</p>
                    </div>
                    <span className="demo-badge">DEMO DATA</span>
                  </div>

                  <div className="admin-stats">
                    <Stat label="Total visitors" value="—" icon={<Users/>}/>
                    <Stat label="Link submissions" value="0" icon={<Link2/>}/>
                    <Stat label="Active campaigns" value="0" icon={<Gift/>}/>
                  </div>

                  <div className="admin-table">
                    <div className="table-title">
                      Recent activity <span>Demo preview</span>
                    </div>
                    <div className="empty-row">
                      No activity to display yet.
                    </div>
                  </div>
                </>
              )}

              {adminTab==='campaigns' && (
                <>
                  <h2>Campaigns</h2>
                  <p className="muted">
                    Create and manage campaign details in your future backend.
                  </p>

                  <div className="setting-card">
                    <Gift/>
                    <div>
                      <b>No campaigns created</b>
                      <small>
                        Connect a database and campaign API to publish real offers.
                      </small>
                    </div>

                    <button
                      className="secondary-btn small-btn"
                      onClick={() =>
                        setNotice(
                          'Campaign creation requires a backend and database.'
                        )
                      }
                    >
                      <Plus size={14}/> New campaign
                    </button>
                  </div>
                </>
              )}

              {adminTab==='users' && (
                <>
                  <h2>Users</h2>
                  <p className="muted">
                    User records are not stored by this front-end demo.
                  </p>
                  <div className="empty-row">No user records.</div>
                </>
              )}

              {adminTab==='settings' && (
                <>
                  <h2>Settings</h2>
                  <p className="muted">
                    Update the brand and social URLs in <code>src/main.jsx</code>.
                  </p>

                  <div className="setting-card">
                    <Settings/>
                    <div>
                      <b>Brand settings</b>
                      <small>Current brand: Zoza</small>
                    </div>
                    <span className="status-tag">Configured</span>
                  </div>

                  <div className="setting-card">
                    <ShieldCheck/>
                    <div>
                      <b>Security</b>
                      <small>Add server-side admin login before launch.</small>
                    </div>
                    <span className="warning-tag">Action needed</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {notice && <div className="inline-notice">{notice}</div>}

          <Footer navigate={navigate}/>
        </main>
      )}

      {['email','skills','docs','catalog'].includes(page) && (
        <main className="page-main narrow">
          <div className="page-intro">
            <div className="eyebrow">ZOZA WORKSPACE</div>

            <h1>
              {{
                email:'Email Engine',
                skills:'Free Skills',
                docs:'Setup Docs',
                catalog:'Catalog'
              }[page]}
            </h1>

            <p>
              This section is ready for your content and integrations.
            </p>
          </div>

          <div className="coming-card">
            <div className="coming-icon">
              <Sparkles size={26}/>
            </div>

            <h2>Coming soon</h2>

            <p>
              Add your own tools, guides, templates and resources here.
              The navigation and page structure are already in place.
            </p>

            <button className="primary-btn" onClick={() => navigate('home')}>
              Back to home <ArrowUpRight size={16}/>
            </button>
          </div>

          <Footer navigate={navigate}/>
        </main>
      )}
    </div>
  );
}

function Feature({icon,title,text,action}) {
  return (
    <button className="feature-card" onClick={action}>
      <span className="feature-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="feature-more">
        Explore <ArrowUpRight size={15}/>
      </span>
    </button>
  );
}

function PlanCard({icon,title,subtitle,detail,tag,onClick}) {
  return (
    <div className="plan-card">
      <div className="plan-top">
        <span className="provider-icon">{icon}</span>
        <span className="availability">Check availability</span>
      </div>

      <h3>{title}</h3>
      <p className="plan-sub">{subtitle}</p>
      <p className="plan-detail">{detail}</p>

      <div className="plan-bottom">
        <span>{tag}</span>

        <button
          type="button"
          onClick={onClick}
          aria-label={`Open ${title} official page`}
        >
          <ArrowUpRight size={17}/>
        </button>
      </div>
    </div>
  );
}

function Stat({label,value,icon}) {
  return (
    <div className="admin-stat">
      <span>{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  );
}

function Footer({navigate}) {
  return (
    <footer className="footer">
      <button className="footer-brand" onClick={()=>navigate('home')}>
        Zoza<span>.</span>
      </button>

      <span>
        Independent community project · Not affiliated with AI providers.
      </span>

      <div>
        <button onClick={()=>navigate('docs')}>Docs</button>
        <button onClick={()=>navigate('catalog')}>Catalog</button>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
