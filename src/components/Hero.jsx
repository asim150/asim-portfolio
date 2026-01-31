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
      }, 800);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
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

        {/* ONLY RESUME BUTTON */}
        <div className="buttons">
          <a
            href="/resume/Mohammad_Asim.pdf"
            download
            className="btn primary"
          >
            Resume ⬇
          </a>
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
