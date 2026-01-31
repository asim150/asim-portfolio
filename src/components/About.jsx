import "../styles/about.css";

export default function About() {
    return (
        <section className="about">
            <div className="about-container">
                <h2>About Me</h2>
                <div className="underline"></div>

                <div className="about-text">
                    <p>
                        Hi, glad you’re here. I’m an entry-level{" "}
                        <span className="highlight-blue">Full-Stack Web Developer</span>{" "}
                        who enjoys building modern web applications and learning how
                        things work behind the scenes.
                    </p>

                    <p>
                        I like turning ideas and designs into clean, responsive user
                        interfaces and writing simple, efficient code. I’m always
                        curious to learn new technologies and improve the way I build
                        and structure applications.
                    </p>

                    <p>
                        I started my journey in{" "}
                        <span className="highlight-purple">Forensic Science</span> and
                        moved into Tech, which helped me develop a strong
                        problem-solving mindset. I enjoy working with responsive
                        design, basic data structures, and building real-world
                        projects that solve practical problems.
                    </p>
                </div>

                <div className="divider"></div>

                {/* QUOTE SECTION */}
                {/* QUOTE SECTION */}
                <div className="quote-section right">
                    <div className="quote-content">
                        <span className="quote-title">A QUOTE THAT INSPIRES ME</span>

                        <p className="quote-text">
                            “Miles to go before I sleep.”
                        </p>

                        <p className="quote-author">— Robert Frost</p>

                        <p className="quote-subtext">
                            A reminder to stay committed to the journey, keep moving forward,
                            and finish what I’ve started — no matter how long the road feels.
                        </p>
                    </div>


                    <div className="quote-icon">🍃</div>
                </div>
            </div>
        </section>
    );
}
