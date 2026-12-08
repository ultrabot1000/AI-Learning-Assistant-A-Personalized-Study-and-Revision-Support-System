import { Link } from 'react-router-dom';

const features = [
  { icon: '▤', title: 'Your materials, organised', text: 'Keep course notes and learning documents together in one place.' },
  { icon: '✦', title: 'Learn with AI support', text: 'Ask questions about your study materials and explore concepts.' },
  { icon: '✓', title: 'Revise with confidence', text: 'Turn learning materials into summaries and practice activities.' },
];

function App() {
  return (
    <main>
      <nav className="nav wrap">
        <Link className="brand" to="/"><span className="brand-mark">✦</span> Learn<span>Mate</span></Link>
        <div className="nav-links"><a href="#features">Features</a><a href="#how">How it works</a></div>
        <div className="nav-actions"><Link className="login-link" to="/login">Log in</Link><Link className="button button-small" to="/register">Get started <span>→</span></Link></div>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> YOUR PERSONAL AI STUDY COMPANION</div>
          <h1>Study smarter.<br /><span>Understand deeper.</span></h1>
          <p className="hero-text">Bring your course materials together, ask better questions, and make every study session count.</p>
          <div className="hero-actions"><Link className="button" to="/register">Start learning for free <span>→</span></Link><a className="text-link" href="#how">See how it works <span>↓</span></a></div>
          <div className="hero-note"><span className="avatars">S&nbsp; M&nbsp; T</span><span>Made for curious students</span><span className="dot-separator">•</span><span>English &amp; Bangla-ready</span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration of a study dashboard">
          <div className="glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="study-card">
            <div className="card-top"><span className="mini-brand">✦ LearnMate</span><span className="status">● YOUR STUDY SPACE</span></div>
            <div className="welcome">Good evening, learner <span>✦</span></div>
            <div className="muted">Ready to make progress today?</div>
            <div className="progress-label"><span>Weekly study goal</span><b>68%</b></div>
            <div className="progress-track"><i /></div>
            <div className="study-grid"><div className="study-tile purple"><span>▤</span><b>My courses</b><small>Keep everything organised</small></div><div className="study-tile mint"><span>✧</span><b>AI study chat</b><small>Get help with your notes</small></div></div>
            <div className="tip"><span>✦</span><div><b>A little progress adds up.</b><small>Your next great idea starts with a question.</small></div></div>
          </div>
          <div className="float-chip chip-top">✦ <span>Learn at your pace</span></div>
          <div className="float-chip chip-bottom">বাংলা <span>English + Bangla</span></div>
        </div>
      </section>

      <section className="trust wrap"><span>ONE SPACE FOR YOUR LEARNING JOURNEY</span><div><b>Organise</b><i /> <b>Understand</b><i /> <b>Practise</b><i /> <b>Grow</b></div></section>

      <section className="features-section" id="features"><div className="wrap"><div className="section-heading"><div className="eyebrow">BUILT AROUND THE WAY YOU LEARN</div><h2>Everything you need to <span>move forward.</span></h2><p>Less time searching through notes. More time understanding what matters.</p></div><div className="feature-grid">{features.map((feature) => <article className="feature-card" key={feature.title}><div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></div></section>

      <section className="how-section wrap" id="how"><div><div className="eyebrow">A SIMPLE STUDY FLOW</div><h2>Your materials.<br /><span>Your momentum.</span></h2></div><div className="steps"><p><b>01</b><span><strong>Add your materials</strong><small>Organise courses, upload PDFs, or paste your notes.</small></span></p><p><b>02</b><span><strong>Explore with assistance</strong><small>Ask questions and get help grounded in your material when available.</small></span></p><p><b>03</b><span><strong>Make revision count</strong><small>Use summaries and practice activities to reinforce learning.</small></span></p></div></section>

      <footer className="footer"><div className="wrap footer-inner"><Link className="brand" to="/"><span className="brand-mark">✦</span> Learn<span>Mate</span></Link><span>AI Learning Assistant · A personalized study and revision support system</span><span>Built for students, with care.</span></div></footer>
    </main>
  );
}

export default App;