import "../styles/experience.css";

export default function Experience() {
  return (
    <section className="experience">
      <h2>Experience & Education</h2>
      <div className="exp-underline"></div>

      <div className="exp-container">
        {/* EXPERIENCE */}
        <div className="exp-block">
          <h3 className="exp-title blue">
            <span className="icon">💼</span>
            <span className="title-text">Experience</span>
          </h3>

          <div className="timeline">
            <div className="timeline-item">
              <span className="dot blue"></span>

              <div className="timeline-content">
                <h4>Project Experience</h4>
                <span className="date">01/2025 – Present</span>

                <ul>
                  <li>
                    Built and deployed static and dynamic web applications
                    using React, Node.js, and MongoDB.
                  </li>
                  <li>
                    Integrated REST APIs, authentication, authorization,
                    and payment gateways.
                  </li>
                  <li>
                    Supported containerized and cloud deployments using
                    Docker, AWS, and Nginx.
                  </li>
                  <li>
                    Assisted junior learners with coding interviews and
                    DSA preparation.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* EDUCATION */}
        <div className="exp-block">
          <h3 className="exp-title purple">
            <span className="icon">🎓</span>
            <span className="title-text">Education</span>
          </h3>

          <div className="timeline">
            <div className="timeline-item">
              <span className="dot purple"></span>

              <div className="timeline-content">
                <h4>MERN Stack Development</h4>
                <p className="place">Brototype, Kochi, Kerala</p>
                <span className="date purple-text">2025 – 2026</span>
              </div>
            </div>

            <div className="timeline-item">
              <span className="dot purple"></span>

              <div className="timeline-content">
                <h4>
                  Bachelor of Science (BSc) – Forensic Science
                </h4>
                <p className="place">
                  Yenepoya University / YIASCM College, Mangalore
                </p>
                <span className="date purple-text">2020 – 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
