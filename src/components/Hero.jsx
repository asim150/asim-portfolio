import "../styles/hero.css";
import profile from "../assets/profile.jpeg";
import { useEffect, useState } from "react";

export default function Hero() {
  const roles = [
    "Full Stack Developer",
    "Software Engineer",
    "QA Engineer",
  ];

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false); // fade out

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setVisible(true); // fade in
      }, 800); // fade duration
    }, 2800); // total time per role

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="spotlight"></div>

      <div className="hero-left">
        <div className="profile-ring">
  <img src={profile} alt="profile" className="profile-img" />
</div>


        {/* ROTATING ROLE */}
        <p className="open-line">Open to work as</p>

<p className={`role fade ${visible ? "show" : "hide"}`}>
  {roles[index]}
</p>


        <h1>
          Hi, I’m <br />
          <span>Mohammad Asim</span>
        </h1>

        <p className="description">
          I build responsive web applications focused on clarity,
          usability, and scalable backend systems.
        </p>

        <div className="buttons">
          <button className="btn primary">View Work</button>
          <button className="btn secondary">Resume ⬇</button>
        </div>
      </div>

      <div className="hero-right">
        <span className="icon react">⚛</span>
        <span className="icon js">JS</span>
        <span className="icon node">⬢</span>
        <span className="icon mongo">🍃</span>
        <span className="icon python">🐍</span>
        <span className="icon css">CSS</span>
      </div>
    </section>
  );
}
