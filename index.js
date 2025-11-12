import Head from 'next/head'

const visas = [
  {
    id: 'dtv',
    title: 'Destination Thailand Visa (DTV)',
    subtitle: 'Digital Nomad Visa for remote workers',
    price: '฿18,000 (with assistance)',
    blurb: 'Live and work remotely in Thailand with a streamlined application process.'
  },
  {
    id: 'non-b',
    title: 'Non-B Work Visa',
    subtitle: 'For professionals and business owners',
    price: '฿25,000 (with assistance)',
    blurb: 'Work legally in Thailand — for employees, founders, and business owners.'
  },
  {
    id: 'smart',
    title: 'SMART Visa',
    subtitle: 'For high-skilled talent and investors',
    price: '฿75,000 (with assistance)',
    blurb: 'Attracts executives, entrepreneurs, researchers and investors.'
  },
  {
    id: 'ltr',
    title: 'Long-Term Residence (LTR)',
    subtitle: 'A path for long-term living in Thailand',
    price: '฿85,000 (with assistance)',
    blurb: 'Designed for people looking to make Thailand their long-term home.'
  }
]

export default function Home() {
  return (
    <>
      <Head>
        <title>Thailand Visas — Simple. Fast. Trusted.</title>
        <meta name="description" content="Apply for Thailand visas with clear guidance, fast support, and modern online tools. DTV, Non-B, SMART, LTR" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container">
        <header className="nav">
          <div className="logo">ThaiVisas</div>
          <nav>
            <a href="#visas">Visas</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero">
          <div className="hero-inner">
            <h1>Move to Thailand with confidence.</h1>
            <p className="lead">Fast, clear guidance for DTV, Non‑B, SMART, and LTR visas — designed for remote workers, professionals, and investors.</p>
            <div className="cta-row">
              <a className="btn primary" href="#visas">Explore visas</a>
              <a className="btn ghost" href="mailto:hello@example.com?subject=Visa%20help">Get help</a>
            </div>
          </div>
          <div className="hero-image" aria-hidden>
            <!-- decorative background -->
          </div>
        </section>

        <section id="visas" className="cards">
          <h2>Popular visa categories</h2>
          <p className="muted">Curated and summarized from public resources.</p>
          <div className="grid">
            {visas.map(v => (
              <article key={v.id} className="card">
                <h3>{v.title}</h3>
                <p className="subtitle">{v.subtitle}</p>
                <p className="price">{v.price}</p>
                <p>{v.blurb}</p>
                <div className="card-actions">
                  <a className="btn small" href={`#contact`}>Start application</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="how">
          <h2>How it works</h2>
          <ol>
            <li><strong>Choose a visa.</strong> Pick the category that fits your goals.</li>
            <li><strong>Prepare documents.</strong> We provide checklists and templates.</li>
            <li><strong>Apply online.</strong> Submit with our guided forms.</li>
            <li><strong>Move in.</strong> Get support with arrival and compliance.</li>
          </ol>
        </section>

        <section id="contact" className="contact">
          <h2>Ready to start?</h2>
          <p>Tell us a bit about your needs and we'll reply within one business day.</p>
          <form action="mailto:hello@example.com" method="GET" className="contact-form">
            <input name="name" placeholder="Your name" required />
            <input name="email" placeholder="Email address" required />
            <select name="visa">
              <option value="DTV">Destination Thailand Visa (DTV)</option>
              <option value="Non-B">Non-B Work Visa</option>
              <option value="SMART">SMART Visa</option>
              <option value="LTR">Long-Term Residence (LTR)</option>
            </select>
            <textarea name="message" placeholder="Short message"></textarea>
            <button className="btn primary" type="submit">Email us</button>
          </form>
        </section>

        <footer className="footer">
          <p>© {new Date().getFullYear()} ThaiVisas — Not a law firm. For guidance and informational purposes only.</p>
        </footer>
      </main>

      <style jsx>{`
        :root{
          --max-w: 1100px;
          --accent: #0b6b5a;
          --muted: #667085;
        }
        .container{
          max-width: var(--max-w);
          margin: 0 auto;
          padding: 24px;
          font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
        }
        .nav{display:flex;align-items:center;justify-content:space-between;padding:8px 0;}
        .logo{font-weight:700;color:var(--accent);}
        .nav a{margin-left:16px;text-decoration:none;color:var(--muted);font-size:0.95rem;}
        .hero{display:grid;grid-template-columns:1fr 360px;gap:24px;align-items:center;padding:36px 0;}
        .hero h1{font-size:2.1rem;margin:0 0 8px;}
        .lead{color:var(--muted);margin:0 0 18px;}
        .cta-row{display:flex;gap:12px;}
        .btn{padding:10px 14px;border-radius:10px;text-decoration:none;display:inline-block;border:1px solid transparent;}
        .btn.primary{background:var(--accent);color:white;}
        .btn.ghost{background:transparent;border:1px solid #e6eef0;color:var(--muted);}
        .cards{padding:24px 0;}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:16px;}
        .card{padding:16px;border-radius:12px;border:1px solid #f0f3f4;background:white;box-shadow:0 6px 20px -12px rgba(2,6,23,0.08);}
        .subtitle{color:var(--muted);font-size:0.95rem;margin-top:6px;}
        .price{font-weight:700;margin:10px 0;color:var(--accent);}
        .how{padding:24px 0;}
        .how ol{padding-left:18px;color:var(--muted);}
        .contact{padding:24px 0;}
        .contact-form{display:grid;gap:10px;max-width:560px;}
        input, textarea, select{padding:10px;border-radius:8px;border:1px solid #e6eef0;font-size:0.95rem;}
        textarea{min-height:100px;}
        .footer{padding:24px 0;color:var(--muted);font-size:0.9rem;}
        @media (max-width:800px){
          .hero{grid-template-columns:1fr; text-align:center;}
          .hero-image{display:none;}
          .nav a{display:none;}
        }
      `}</style>
    </>
  )
}
