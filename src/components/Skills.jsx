import "../styles/skills.css";

export default function Skills() {
  return (
    <section  id ="skills" className="skills">
      <h2>Technical Skills</h2>
      <div className="skills-underline"></div>

      <div className="skills-grid">
        {/* LANGUAGES */}
        <div className="skill-card">
          <h3>Languages</h3>
          <div className="skill-items">
            <span>C++</span>
            <span>Python</span>
            <span>JavaScript</span>
            <span>SAP ABAP</span>
            <span>SQL</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>

        {/* FRAMEWORKS */}
        <div className="skill-card">
          <h3>Frameworks</h3>
          <div className="skill-items">
            <span>ReactJS</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>Django</span>
            <span>Tkinter</span>
            <span>Bootstrap</span>
          </div>
        </div>

        {/* DATABASES & TOOLS */}
        <div className="skill-card">
          <h3>Databases & Tools</h3>
          <div className="skill-items">
            <span>MySQL</span>
            <span>MongoDB</span>
            <span>Git</span>
            <span>VS Code</span>
            <span>Postman</span>
          </div>
        </div>

        {/* LIBRARIES & TECHNOLOGIES */}
        <div className="skill-card">
          <h3>Libraries & Technologies</h3>
          <div className="skill-items">
            <span>OpenCV</span>
            <span>NumPy</span>
            <span>Pandas</span>
            <span>Haar Cascade</span>
            <span>LBPH</span>
            <span>S/4HANA</span>
          </div>
        </div>
      </div>

      <p className="skills-footer">
        Always learning and exploring new technologies to stay ahead in the
        ever-evolving tech landscape.
      </p>
    </section>
  );
}
