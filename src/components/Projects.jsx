import "../styles/projects.css";
import starSocial from "../assets/projects/star-social.png";
import attendance from "../assets/projects/attendance.webp";
import bookstore from "../assets/projects/bookstore.png";

export default function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>Featured Projects</h2>
      <div className="projects-underline"></div>

      <div className="projects-grid">
        {/* PROJECT 1 */}
        <div className="project-card">
          <div className="project-inner">
            {/* FRONT */}
            <div className="project-front">
              <img
                src={starSocial}
                alt="Star Social"
                className="project-image"
              />

              <h3 className="highlight">Star Social</h3>
              <span className="project-type">Django · Oct 2025</span>

              <p>
                A social media web application built with Django that enables
                users to create posts, manage groups, and interact through
                group-based feeds.
              </p>

              <div className="tech-stack">
                <span>Django</span>
                <span>Python</span>
                <span>SQLite</span>
                <span>Bootstrap</span>
              </div>
            </div>

            {/* BACK */}
            <div className="project-back">
              <h4>Key Highlights</h4>
              <ul>
                <li>CRUD operations using Django ORM</li>
                <li>Group-based posts & access control</li>
                <li>Reusable UI with Bootstrap 5</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PROJECT 2 */}
        <div className="project-card">
          <div className="project-inner">
            <div className="project-front">
              <img
                src={attendance}
                alt="Smart Attendance System"
                className="project-image"
              />

              <h3>Smart Attendance System</h3>
              <span className="project-type">Python · OpenCV</span>

              <p>
                A real-time face recognition based attendance system with GUI
                integration to automate attendance logging.
              </p>

              <div className="tech-stack">
                <span>Python</span>
                <span>OpenCV</span>
                <span>LBPH</span>
                <span>Tkinter</span>
              </div>
            </div>

            <div className="project-back">
              <h4>Key Highlights</h4>
              <ul>
                <li>Haar Cascade face detection</li>
                <li>LBPH model for recognition</li>
                <li>CSV export with timestamps</li>
              </ul>
            </div>
          </div>
        </div>

        {/* PROJECT 3 */}
        <div className="project-card">
          <div className="project-inner">
            <div className="project-front">
              <img
                src={bookstore}
                alt="Book Store Management System"
                className="project-image"
              />

              <h3>Book Store Management</h3>
              <span className="project-type">MERN · June 2025</span>

              <p>
                A full-stack MERN application for managing books with complete
                CRUD functionality and a modern responsive UI.
              </p>

              <div className="tech-stack">
                <span>MongoDB</span>
                <span>Express</span>
                <span>React</span>
                <span>Node</span>
              </div>
            </div>

            <div className="project-back">
              <h4>Key Highlights</h4>
              <ul>
                <li>REST APIs with Express</li>
                <li>React Router & Tailwind UI</li>
                <li>Axios + Notistack alerts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
