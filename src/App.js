import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/UserDashboard";
import "./App.css";

const pages = {
  about: [
    "About MuscleMate",
    "A hackathon concept for athletes exploring hand rehabilitation. The glove and companion dashboard illustrate how a movement session might look to an athlete and their care team.",
  ],
  technology: [
    "Inside the glove",
    "The design pairs textile sensors with a wrist module. Electromyography (EMG) measures electrical activity associated with muscle contraction. The proposed module would relay readings to a companion app.",
    "The concept also explores neuromuscular stimulation. This prototype does not control hardware or deliver stimulation.",
  ],
  features: [
    "Glove features",
    "Flexible fingers and conductive seams are designed to follow the hand. A wrist module brings the signals together. The dashboard shows a sample session as a series of peaks and rest periods.",
  ],
  howitworks: [
    "How it works",
    "01   Capture — Sensors in the glove would pick up electrical activity during movement.",
    "02   Process — The wrist module would relay the signal to the app.",
    "03   Review — Select a sample session to compare its peaks and pauses.",
  ],
  facilities: [
    "In the clinic",
    "The proposed clinic view would let an athlete review session patterns alongside a physiotherapist. This project has no operating clinics or booking service.",
  ],
  userguide: [
    "Demo guide",
    "Open the dashboard and choose a sample session. Select a different day to see how the shape of the signal changes. The values are fictional and have no clinical interpretation.",
  ],
  support: [
    "Support",
    "Explore the demo guide or visit the project on GitHub to share feedback. No device or account is needed.",
  ],
  contactus: [
    "Contact the project",
    "For questions about this hackathon project, visit the GitHub repository. Please keep personal health information out of public issues.",
  ],
  faq: ["Common questions"],
};
const questions = [
  [
    "Can I buy a glove?",
    "This is a design concept. There is no device for sale.",
  ],
  [
    "Is the data real?",
    "All sessions are simulated. The demo collects no health information.",
  ],
  [
    "What does EMG mean?",
    "Electromyography records the electrical activity of muscles. The dashboard illustrates a signal in arbitrary units.",
  ],
];
function Info({ page }) {
  const [title, ...paragraphs] = pages[page];
  return (
    <section className="panel">
      <small>MuscleMate / Concept</small>
      <h1>{title}</h1>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {page === "faq" &&
        questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      {["support", "contactus"].includes(page) ? (
        <>
          <Link className="cta" to="/userguide">
            Demo guide →
          </Link>{" "}
          <a href="https://github.com/omirzakaminax/musclemate-frontend">
            GitHub ↗
          </a>
        </>
      ) : (
        <Link className="cta" to="/userdashboard">
          View demo ↗
        </Link>
      )}
    </section>
  );
}
function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header>
        <Link className="brand" to="/">
          <i />
          MuscleMate
        </Link>
        <nav>
          <NavLink to="/">Overview</NavLink>
          <NavLink to="/technology">Technology</NavLink>
          <NavLink to="/howitworks">How it works</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
        </nav>
        <Link className="cta" to="/userdashboard">
          Try demo ↗
        </Link>
      </header>
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/userdashboard" element={<Dashboard />} />
          {Object.keys(pages).map((page) => (
            <Route
              key={page}
              path={"/" + page}
              element={<Info page={page} />}
            />
          ))}
          <Route path="*" element={<Link to="/">Back to overview</Link>} />
        </Routes>
      </main>
      <footer>
        {Object.entries(pages).map(([slug, [title]]) => (
          <Link key={slug} to={"/" + slug}>
            {title}
          </Link>
        ))}
        <p>
          Hackathon prototype · Concept rendering and simulated data · For
          demonstration only
        </p>
      </footer>
    </>
  );
}
export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
