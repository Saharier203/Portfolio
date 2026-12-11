import { profile } from "../data/portfolio";
import { Arrow, WindowBar } from "./Shared";

export function InfoWindow({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`info-window${className ? ` ${className}` : ""}`}
      aria-label="Contact, interests, and academic profile"
    >
      <WindowBar label="a little more about me" />
      <div className="info-content">
        <p className="eyebrow">Let's connect</p>
        <a className="info-contact" href={`mailto:${profile.email}`}>
          <span>Email</span>
          <strong>{profile.email}</strong>
          <Arrow />
        </a>
        <a className="info-contact" href={profile.github} target="_blank" rel="noreferrer">
          <span>GitHub</span>
          <strong>github.com/Saharier203</strong>
          <Arrow />
        </a>
        <div className="info-contact unavailable">
          <span>LinkedIn</span>
          <strong>Link coming soon</strong>
        </div>
        <div className="info-block">
          <h2>
            Areas of interest<span className="accent">.</span>
          </h2>
          <ul>
            {[
              "Multimodal AI & Video Analysis",
              "Computer Vision & Language Models",
              "Educational Technology",
              "Software Application Development",
              "Workflow Automation",
            ].map((item, i) => (
              <li key={item}>
                <span className="mono">0{i + 1}</span>
                {item}
                <span aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="info-block academics">
          <span className="eyebrow">Currently at</span>
          <h2>
            United International
            <br />
            University
          </h2>
          <p>BSc in Computer Science and Engineering</p>
          <div>
            <span>Bangladesh</span>
            <strong>Expected 2026</strong>
          </div>
        </div>
      </div>
    </aside>
  );
}
