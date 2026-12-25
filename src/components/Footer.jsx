import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ paddingBlock: 0 }}>
        <p>
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React, Vite &amp;
          Framer Motion.
        </p>
      </div>
    </footer>
  );
}