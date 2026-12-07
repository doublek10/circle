import { useState } from "react";

const PHONE = "254111427110";
const wa = (msg: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;

type Level = { id: string; name: string; range: string; color: string; text: string; points: string[] };
const LEVELS: Level[] = [
  { id: "early", name: "Early Years", range: "Playgroup, PP1 & PP2", color: "var(--green)",
    text: "A warm, playful foundation focused on literacy, numeracy, creativity and social confidence in a child-friendly environment.",
    points: ["Play-based learning", "Early literacy and numbers", "Creative arts and music", "Safe, spacious play areas"] },
  { id: "primary", name: "Primary School", range: "Grades 1–6", color: "var(--blue)",
    text: "Hands-on CBC instruction paired with dedicated mentorship, digital literacy and talent discovery.",
    points: ["Competency-based lessons", "Digital literacy", "Mentorship for every learner", "Sports, skating and clubs"] },
  { id: "junior", name: "Junior School", range: "Grades 7–9", color: "var(--gold-d)",
    text: "Preparing learners for senior pathways with strong academics, leadership values and practical life skills.",
    points: ["Pathway guidance", "Leadership and values", "Practical life skills", "Strong academic standards"] },
];

const STEPS = [
  ["Send an inquiry", "Message us on WhatsApp or fill in the form below."],
  ["Visit the campus", "Tour the classrooms, play areas and meet our teachers."],
  ["Submit documents", "Bring the child's birth certificate, passport photos and previous report."],
  ["Confirm placement", "Pay the admission fee and receive the uniform checklist."],
];

const LIFE = [
  ["Skating club", "linear-gradient(135deg,#1E3A8A,#3B82F6)"],
  ["Graduation days", "linear-gradient(135deg,#F59E0B,#FCD34D)"],
  ["Safe play areas", "linear-gradient(135deg,#10B981,#6EE7B7)"],
  ["Music and talent", "linear-gradient(135deg,#6D28D9,#A78BFA)"],
  ["Bright classrooms", "linear-gradient(135deg,#0E7490,#67E8F9)"],
];

function Rings() {
  return (
    <svg className="rings" viewBox="0 0 400 400" aria-hidden="true">
      {[190, 150, 110, 70, 30].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} fill="none" stroke={i % 2 ? "#F59E0B" : "#fff"} strokeOpacity={0.14 + i * 0.05} strokeWidth="2" />
      ))}
      <circle cx="200" cy="200" r="12" fill="#F59E0B" />
    </svg>
  );
}

export default function App() {
  const [level, setLevel] = useState(LEVELS[0].id);
  const [tab, setTab] = useState(LEVELS[1].id);
  const [form, setForm] = useState({ parent: "", child: "", grade: "Playgroup", phone: "" });
  const [sent, setSent] = useState(false);
  const active = LEVELS.find((l) => l.id === tab)!;
  const picked = LEVELS.find((l) => l.id === level)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.open(wa(`Hello Circle Spring School, I am ${form.parent} (${form.phone}). I would like the fee structure for ${form.child} joining ${form.grade} in 2027.`), "_blank");
  };

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top"><span className="dot" />Circle Spring School</a>
        <nav>
          <a href="#academics">Academics</a><a href="#life">Student life</a>
          <a href="#admissions">Admissions</a><a href="#contact">Contact</a>
        </nav>
        <a className="btn gold sm" href="#admissions">Apply for 2027</a>
      </header>

      <main id="top">
        <section className="hero">
          <Rings />
          <div className="wrap hero-grid">
            <div>
              <p className="pill">2027 admissions now open</p>
              <h1>My Character, <br />My Destiny.</h1>
              <p className="lead">A safe, vibrant CBC school in Salama Estate, Thika. From Playgroup to Grade 9, we nurture young minds and build strong character for a brighter destiny.</p>
              <div className="row">
                <a className="btn gold" href="#admissions">Apply for 2027 intake</a>
                <a className="btn ghost" href={wa("Hello Circle Spring School, I would like to book a campus visit.")} target="_blank" rel="noreferrer">Book a campus visit</a>
              </div>
              <ul className="facts">
                <li><b>Playgroup – Grade 9</b>one school, one journey</li>
                <li><b>Mon – Fri</b>7:00 AM to 4:30 PM</li>
                <li><b>Thika–Garissa Rd</b>Salama Estate</li>
              </ul>
            </div>
            <aside className="card finder" aria-label="Quick fee inquiry">
              <h2>Ask about fees in one tap</h2>
              <p>Choose your child's level and we'll open WhatsApp with the message ready.</p>
              <div className="chips" role="group" aria-label="Level">
                {LEVELS.map((l) => (
                  <button key={l.id} className={level === l.id ? "chip on" : "chip"} onClick={() => setLevel(l.id)}>{l.name}</button>
                ))}
              </div>
              <p className="muted">{picked.range}</p>
              <a className="btn blue block" target="_blank" rel="noreferrer"
                href={wa(`Hello Circle Spring School, I would like to inquire about admission and fees for ${picked.name} (${picked.range}) in 2027.`)}>
                Ask on WhatsApp
              </a>
            </aside>
          </div>
        </section>

        <section className="band">
          <div className="wrap values">
            <div><h3>Safe and welcoming</h3><p>A spacious compound with wheelchair-accessible entrance and parking.</p></div>
            <div><h3>Competency-based</h3><p>CBC lessons that build skills learners use beyond the classroom.</p></div>
            <div><h3>Whole child</h3><p>Skating, sports, music and graduation showcases build confidence.</p></div>
          </div>
        </section>

        <section id="academics" className="wrap section">
          <h2>Academics for every stage</h2>
          <p className="sub">Choose a level to see how we teach it.</p>
          <div className="tabs" role="tablist">
            {LEVELS.map((l) => (
              <button key={l.id} role="tab" aria-selected={tab === l.id} className={tab === l.id ? "tab on" : "tab"} onClick={() => setTab(l.id)}>
                {l.name}
              </button>
            ))}
          </div>
          <div className="panel" style={{ borderColor: active.color }}>
            <div>
              <h3 style={{ color: active.color }}>{active.range}</h3>
              <p>{active.text}</p>
            </div>
            <ul>{active.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </section>

        <section id="life" className="wrap section">
          <h2>Life beyond the classroom</h2>
          <p className="sub">Replace these tiles with your own photos in <code>src/App.tsx</code>.</p>
          <div className="gallery">
            {LIFE.map(([t, bg], i) => (
              <figure key={t} className={`tile t${i}`} style={{ background: bg }}><figcaption>{t}</figcaption></figure>
            ))}
          </div>
        </section>

        <section id="admissions" className="band dark">
          <div className="wrap section">
            <h2>How admission works</h2>
            <ol className="steps">
              {STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
            <form className="card form" onSubmit={submit}>
              <h3>Request the 2027 fee structure</h3>
              <label>Parent name<input required value={form.parent} onChange={(e) => setForm({ ...form, parent: e.target.value })} /></label>
              <label>Phone number<input required type="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
              <label>Child's name<input required value={form.child} onChange={(e) => setForm({ ...form, child: e.target.value })} /></label>
              <label>Joining
                <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
                  {["Playgroup", "PP1", "PP2", ...Array.from({ length: 9 }, (_, i) => `Grade ${i + 1}`)].map((g) => <option key={g}>{g}</option>)}
                </select>
              </label>
              <button className="btn gold block" type="submit">Send inquiry on WhatsApp</button>
              {sent && <p className="ok" role="status">WhatsApp opened with your details. We will reply during school hours.</p>}
            </form>
          </div>
        </section>

        <section id="contact" className="wrap section contact">
          <div>
            <h2>Visit us in Salama</h2>
            <p>Salama Estate, along Thika–Garissa Road, Thika, Kiambu County.</p>
            <p><b>Hours:</b> Monday to Friday, 7:00 AM to 4:30 PM</p>
            <p><b>Phone / WhatsApp:</b> <a href="tel:+254111427110">+254 111 427 110</a></p>
            <p><b>Email:</b> <a href="mailto:circlespringschool@gmail.com">circlespringschool@gmail.com</a></p>
            <a className="btn blue" href="tel:+254111427110">Call the school</a>
          </div>
          <iframe title="Circle Spring School map" loading="lazy" src="https://www.google.com/maps?q=Circle+Spring+School+Salama+Thika&output=embed" />
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© 2026 Circle Spring School. Quality education for a brighter future.</span>
          <a href={wa("Hello Circle Spring School, I would like to inquire about admission.")} target="_blank" rel="noreferrer">WhatsApp us</a>
        </div>
      </footer>
      <a className="fab" aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" href={wa("Hello Circle Spring School, I would like to inquire about admission.")}>Chat</a>
    </>
  );
}
