import { ArrowUpRight, CodeXml } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import resume from '../../assets/files/Andrew-Martinez-Resume.pdf';
import './Navbar.css';

export default function Navbar() {
  return (
    <header>
      <div className="bar wrap">
        <Link className="brand" to="/" aria-label="Andrew Martinez home">
          <CodeXml size={29} />
          AM
        </Link>
        <nav aria-label="Main">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/education">Education</NavLink>
        </nav>
        <a className="resume" href={resume} target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
