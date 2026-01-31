import "../styles/experience.css";

export default function Experience() {
  return (
    <section id="experience" className="experience">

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
                <h4>Associate Analyst (SAP)</h4>
                <p className="place">Deloitte</p>
                <span className="date">Jan 2026 – Present</span>

                <ul>
                  <li>
                    Working as a full-time Associate Analyst in SAP, contributing
                    to enterprise-level business processes and system workflows.
                  </li>
                  <li>
                    Gained hands-on experience with structured corporate environments,
                    documentation standards, and real-world project execution.
                  </li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <span className="dot blue"></span>

              <div className="timeline-content">
                <h4>SAP Analyst Intern</h4>
                <p className="place">Deloitte</p>
                <span className="date">Jul 2025 – Jan 2026</span>

                <ul>
                  <li>
                    Completed a structured internship focused on SAP fundamentals,
                    enterprise systems, and business process understanding.
                  </li>
                  <li>
                    Transitioned successfully from internship to full-time role
                    based on performance and learning outcomes.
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
                <h4>
                  Bachelor of Technology (B.Tech) – Information Technology
                </h4>
                <p className="place">
                  GL Bajaj Institute of Technology and Management, Greater Noida
                </p>
                <span className="date purple-text">
                  Aug 2022 – Oct 2025
                </span>
              </div>
            </div>

            <div className="timeline-item">
              <span className="dot purple"></span>

              <div className="timeline-content">
                <h4>
                  Diploma – Computer Engineering
                </h4>
                <p className="place">
                  Jamia Millia Islamia, New Delhi
                </p>
                <span className="date purple-text">
                  Aug 2018 – Oct 2021
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
