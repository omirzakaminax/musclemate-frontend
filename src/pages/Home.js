import { Link } from "react-router-dom";
import { Signal } from "./UserDashboard";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <small>Hand rehabilitation</small>
          <h1>
            Recovery
            <br />
            in <em>motion.</em>
          </h1>
          <p>
            Meet MuscleMate, a smart glove concept that turns muscle activity
            into a visual record of each movement.
          </p>
          <div className="actions">
            <Link className="cta" to="/userdashboard">
              Explore demo ↗
            </Link>
            <Link to="/howitworks">How it works →</Link>
          </div>
        </div>
        <div className="product">
          <img
            src="glove.webp"
            alt="Concept rendering of a charcoal sensor glove with conductive seams"
          />
          <Link to="/userdashboard" className="monitor">
            EMG signal <span>Demo</span>
            <Signal index={0} />
          </Link>
        </div>
      </section>
      <section className="steps">
        <small>From hand to screen</small>
        <h2>Inside MuscleMate</h2>
        <div>
          {[
            ["Sense", "Textile sensors", "technology"],
            ["Connect", "Wrist module", "features"],
            ["Review", "Session playback", "userdashboard"],
          ].map(([title, caption, path], i) => (
            <Link key={title} to={"/" + path}>
              0{i + 1}　↗<h3>{title}</h3>
              {caption}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
