import "../styles/about.css";

export default function About() {
    return (
        <section id="about" className="about">

            <div className="about-container">
                <h2>About Me</h2>
                <div className="underline"></div>

                <div className="about-text">
                    <p>
                        Hi, I’m <span className="highlight-blue">Mohammad Asim</span>, an
                        entry-level <span className="highlight-blue">Full-Stack Developer</span>{" "}
                        who enjoys building practical, user-focused web applications and
                        understanding how systems work end to end.
                    </p>

                    <p>
                        I work with technologies like{" "}
                        <span className="highlight-purple">
                            Python, Django, React, Node.js, and MySQL
                        </span>, and I enjoy turning ideas into clean, responsive interfaces
                        backed by efficient and scalable logic.
                    </p>

                    <p>
                        I’m currently working at{" "}
                        <span className="highlight-purple">Deloitte</span> as an{" "}
                        <span className="highlight-purple">Associate Analyst (SAP)</span>,
                        where I completed my internship and transitioned into a full-time role.
                        This experience has given me exposure to enterprise systems,
                        structured workflows, and real-world business processes.
                    </p>

                    <p>
                        Alongside my SAP role, I actively work on full-stack and Python-based
                        projects and continue to strengthen my development skills.
                        I’m <span className="highlight-blue">open to opportunities as a developer</span>,
                        where I can apply my technical knowledge, problem-solving mindset,
                        and passion for continuous learning.
                    </p>
                </div>

                <div className="divider"></div>

                {/* QUOTE SECTION */}
                <div className="quote-section right">
                    <div className="quote-content">
                        <span className="quote-title">A QUOTE THAT INSPIRES ME</span>

                        <p className="quote-text">
                            “Miles to go before I sleep.”
                        </p>

                        <p className="quote-author">— Robert Frost</p>

                        <p className="quote-subtext">
                            A reminder to stay consistent, keep learning, and keep moving
                            forward — no matter how long the journey feels.
                        </p>
                    </div>

                    <div className="quote-icon">🍃</div>
                </div>
            </div>
        </section>
    );
}
