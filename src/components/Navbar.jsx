import "../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar-right">
      <a
        href="https://github.com/asim150"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" />
      </a>

      <a
        href="https://www.linkedin.com/in/mohammad-asim-75a608195/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" />
      </a>

      <a
        href="https://leetcode.com/u/Asim9919/"
        target="_blank"
        rel="noreferrer"
        aria-label="LeetCode"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" />
      </a>
    </nav>
  );
}
