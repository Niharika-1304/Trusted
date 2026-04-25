import React from 'react';
import './App.css';
import heroImg from './assets/hero.png';
import aiMechanicImg from './assets/ai-mechanic.png';

const PillarCard = ({ icon, title, description }) => (
  <div className="pillar-card animate-fade-in">
    <div className="pillar-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const TradeCard = ({ icon, title, description, index }) => (
  <div className="trade-card animate-fade-in">
    <div className="trade-card-top">
      <div className="trade-number">{String(index + 1).padStart(2, '0')}</div>
    </div>
    <div className="trade-content">
      <h3>{title}</h3>
      <div className="trade-divider"></div>
      <p>{description}</p>
    </div>
    <div className="trade-icon">{icon}</div>
  </div>
);

const FeatureSection = ({ title, text, image, reverse = false, badge }) => (
  <div className={`feature-showcase ${reverse ? 'reverse' : ''}`}>
    <div className="feature-text animate-fade-in">
      {badge && <span style={{color: 'var(--secondary)', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', display: 'block'}}>{badge}</span>}
      <h2 style={{fontSize: '2.5rem', marginBottom: '20px'}}>{title}</h2>
      <div style={{fontSize: '1.1rem', color: 'var(--text-muted)'}}>{text}</div>
    </div>
    <div className="feature-image animate-fade-in">
      <img src={image} alt={title} />
    </div>
  </div>
);

function App() {
  const pillars = [
    { icon: "🏛️", title: "Business & Private Structures", description: "Legal and structural foundations for independent wealth." },
    { icon: "🌽", title: "Food Systems & Agriculture", description: "Master small-scale and regenerative food production." },
    { icon: "🍄", title: "Mycology & Biological Systems", description: "Fungi for food, medicine, and ecological restoration." },
    { icon: "🌲", title: "Natural & Ecological Systems", description: "Managing land and ecosystems for long-term health." },
    { icon: "🥫", title: "Food Storage & Preservation", description: "Secure your supply with advanced preservation methods." },
    { icon: "🏡", title: "Homesteading & Self-Sufficiency", description: "Practical tools for sovereign family living." },
    { icon: "💧", title: "Water & Infrastructure Systems", description: "Harvesting, filtration, and resilient water cycles." },
    { icon: "⚡", title: "Energy & Fuel Systems", description: "Off-grid power generation and mechanical efficiency." },
    { icon: "🛠️", title: "Skilled Trades Training", description: "Vocational mastery in carpentry, electrical, and more." },
    { icon: "🔧", title: "Automotive & Mechanical Systems", description: "Maintain and repair the tools of modern life." },
    { icon: "⛪", title: "Faith-Based Education", description: "Structured spiritual growth and biblical foundations." },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">TRUSTED ACADEMY</div>
        <div className="nav-links">
          <a href="#overview">Overview</a>
          <a href="#how-it-works">Systems</a>
          <a href="#membership" className="btn btn-primary" style={{padding: '10px 20px'}}>Join Membership</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero section" style={{backgroundImage: `linear-gradient(rgba(27, 67, 50, 0.5), rgba(27, 67, 50, 0.3)), url('/download.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <h1 style={{color: 'white'}}>Learn to Build, Sustain, and <br/> <span style={{color: '#a2e08e'}}>Take Control</span> of Your Life</h1>
            <p style={{color: 'rgba(255,255,255,0.9)', maxWidth: '700px'}}>An all-in-one education ecosystem covering business systems, food production, infrastructure, and real-world skills for individuals and families.</p>
            <div className="hero-btns">
              <button className="btn btn-primary" style={{backgroundColor: '#a2e08e', color: '#1b4332'}}>Join Membership</button>
              <button className="btn btn-secondary" style={{color: 'black', borderColor: 'white'}}>Explore Platform</button>
            </div>
          </div>
        </div>
      </header>

      {/* LMS Athena Section - Moved and Redesigned */}
      <section id="athena" className="section athena-section">
        <div className="container">
          <div className="athena-modular-container animate-fade-in">
            <div className="athena-module-info">
              <span className="athena-badge">AI-POWERED LEARNING</span>
              <h2>Introducing <br/> LMS ATHENA</h2>
              <p>Master complex systems with our intelligent, adaptive learning management platform designed for the modern family.</p>
            </div>
            
            <div className="athena-module-image">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" alt="LMS Athena" />
            </div>
            
            <div className="athena-module-details">
              <h3>Intelligent Learning</h3>
              <ul className="athena-feature-list">
                <li>• AI-generated custom learning paths</li>
                <li>• High-definition video modules & visuals</li>
                <li>• Intelligent progress tracking</li>
                <li>• Industry-recognized path certifications</li>
              </ul>
              <button className="btn btn-primary" style={{marginTop: '20px', width: '100%', background: 'white', color: 'var(--primary)'}}>Explore Athena</button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section id="overview" className="section container">
        <div className="text-center">
          <h2 style={{fontSize: '2.5rem'}}>One Platform. <br/> Complete Life Education.</h2>
          <p style={{color: 'var(--text-muted)', marginTop: '10px'}}>Every system needed for a self-reliant future in one place.</p>
        </div>
        <div className="pillar-grid">
          {pillars.slice(0, 6).map((p, i) => <PillarCard key={i} {...p} />)}
        </div>
        <div className="text-center" style={{marginTop: '40px'}}>
          <button className="btn btn-secondary" style={{padding: '12px 30px', fontSize: '1.1rem'}}>Learn More</button>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="section" style={{background: '#edf4ef'}}>
        <div className="container">
          <div className="text-center">
            <h2 style={{fontSize: '2.5rem'}}>How The Platform Works</h2>
          </div>
          <div className="steps-container">
            <div className="step-card animate-fade-in">
              <div className="step-number">1</div>
              <h3>Join Membership</h3>
              <p>Get instant access to the entire TrustEd digital library and community.</p>
            </div>
            <div className="step-card animate-fade-in">
              <div className="step-number">2</div>
              <h3>Access Systems</h3>
              <p>Explore structured education modules across all life-critical domains.</p>
            </div>
            <div className="step-card animate-fade-in">
              <div className="step-number">3</div>
              <h3>Follow Paths</h3>
              <p>Follow AI-guided learning journeys tailored to your family's needs.</p>
            </div>
            <div className="step-card animate-fade-in">
              <div className="step-number">4</div>
              <h3>Apply in Real Life</h3>
              <p>Take the skills from the screen to the ground with practical guides.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Real World Implementation */}
      <section className="section implementation-section">
        <div className="container implementation-grid">
          <div className="imp-left animate-fade-in">
            <div className="imp-main-image">
              <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" alt="Implementation" />
            </div>
            <div className="imp-stats">
              <div className="stat-item">
                <h3>98%</h3>
                <p>Satisfaction Rate</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <h3>500+</h3>
                <p>Blueprints Provided</p>
              </div>
            </div>
          </div>
          
          <div className="imp-right animate-fade-in">
            <span className="imp-badge">ABOUT OUR SYSTEMS</span>
            <h2>Real-World <br/> Implementation</h2>
            <div className="imp-text-header">
              <p>This is not just theory. We provide step-by-step blueprints for building systems in the real world.</p>
              <button className="btn btn-primary" style={{padding: '12px 25px', borderRadius: '30px'}}>Learn More</button>
            </div>
            
            <div className="imp-sub-image">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" alt="Learning" />
              <div className="play-trigger">
                <div className="play-icon">▶</div>
              </div>
            </div>
            
            <ul className="imp-features-list">
              <li>✅ Detailed Tools & Equipment Breakdowns</li>
              <li>✅ Practical Demonstrations from Experts</li>
              <li>✅ Complete Build Blueprints</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vocational Training */}
      <section className="section trade-section">
        <div className="container">
          <div className="text-center">
            <h2 style={{fontSize: '2.5rem', color: 'white'}}>Vocational & Trade Mastery</h2>
            <p style={{color: 'rgba(255,255,255,0.7)', marginBottom: '40px'}}>Professional level training for essential life trades.</p>
          </div>
          <div className="trade-grid">
            <TradeCard index={0} icon="🪵" title="Carpentry" description="From framing to fine woodworking." />
            <TradeCard index={1} icon="🚿" title="Plumbing" description="Design and maintain fluid systems." />
            <TradeCard index={2} icon="⚡" title="Electrical" description="Safe and efficient power wiring." />
            <TradeCard index={3} icon="🔥" title="Welding" description="Mastering metal fabrication." />
            <TradeCard index={4} icon="🧱" title="Masonry" description="Building foundations that last." />
            <TradeCard index={5} icon="🏎️" title="Automotive" description="Advanced vehicle repair and maintenance." />
          </div>
        </div>
      </section>

      {/* AI Mechanic */}
      <section className="section container" style={{paddingBottom: '20px'}}>
        <FeatureSection 
          badge="ADVANCED TECHNOLOGY"
          title="AI Mechanic System" 
          text={
            <div>
              <p>Experience the future of maintenance with our camera-assisted AI Mechanic. Get real-time feedback as you work.</p>
              <button className="btn btn-primary" style={{marginTop: '30px'}}>Learn More About AI-M</button>
            </div>
          }
          image={aiMechanicImg}
        />
      </section>

      {/* Membership Model */}
      <section id="membership" className="section container" style={{paddingTop: '20px'}}>
        <div className="membership-card animate-fade-in">
          <h2 style={{fontSize: '3rem', marginBottom: '20px'}}>One Membership. <br/> Total Access.</h2>
          <p style={{fontSize: '1.2rem', opacity: 0.9, marginBottom: '40px'}}>Join the private education ecosystem designed for the modern family. Unlock every path, every blueprint, and every AI system.</p>
          <button className="btn btn-white" style={{padding: '20px 40px', fontSize: '1.2rem'}}>Get Full Access Now</button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final-cta-section" style={{backgroundImage: `url('/CTA (2).jpg')`}}>
        <div className="container" style={{maxWidth: '1000px'}}>
          <div className="final-cta-card animate-fade-in">
            <span className="cta-badge">— START BUILDING TODAY —</span>
            <h2>Start Building Your Independent Future</h2>
            <p>Join the private education ecosystem designed for the modern family. Unlock every path, every blueprint, and every AI system and take control of your life.</p>
            <div className="cta-btns">
              <button className="btn cta-btn">Join Now</button>
              <button className="btn cta-btn">Book a Call</button>
            </div>
          </div>
        </div>
      </section>


      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo">TRUSTED ACADEMY</div>
              <p>A complete life-education ecosystem focused on self-reliance, practical skills, and sustainable systems for the modern family.</p>
            </div>
            
            <div className="footer-col">
              <h4>Ecosystem</h4>
              <ul>
                <li><a href="#">Business Systems</a></li>
                <li><a href="#">Food Production</a></li>
                <li><a href="#">Infrastructure</a></li>
                <li><a href="#">Skilled Trades</a></li>
                <li><a href="#">Faith & Ministry</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><a href="#">LMS Athena</a></li>
                <li><a href="#">Certifications</a></li>
                <li><a href="#">AI Mechanic</a></li>
                <li><a href="#">Membership</a></li>
                <li><a href="#">Community</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Stay Connected</h4>
              <p style={{fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)'}}>Get practical tips on self-sufficiency delivered to your inbox.</p>
              <form className="newsletter-form">
                <input type="email" placeholder="Your email address" />
                <button className="btn btn-primary" style={{padding: '12px 20px'}}>Join</button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 TrustEd Academy. All rights reserved.</p>
            <div style={{display: 'flex', gap: '20px'}}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
