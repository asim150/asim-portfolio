import "../styles/navbar.css";

export default function Navbar() {
  return (
    <header className="navbar-wrapper">
      {/* CENTER NAV */}
      <nav className="navbar-center">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* RIGHT SOCIAL ICONS */}
      <nav className="navbar-right">
        <a
          href="https://github.com/asim150"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
            alt="GitHub"
          />
        </a>

        <a
          href="https://www.linkedin.com/in/mohammad-asim-75a608195/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
            alt="LinkedIn"
          />
        </a>

        <a
          href="https://leetcode.com/u/Asim9919/"
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
            alt="LeetCode"
          />
        </a>
      </nav>
    </header>
  );
}
