import { ArrowDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import workstation from '../assets/img/workstation.svg';
import Projects from './Projects';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="role">Full-stack developer</p>
          <h1>
            Andrew
            <br />
            <span>Martinez</span>.
          </h1>
          <p className="intro">
            I build web applications with a focus on backend systems, REST APIs, and databases.
          </p>
          <div className="actions">
            <a className="button" href="#projects">
              View projects <ArrowDown size={18} />
            </a>
            <a aria-label="GitHub" href="https://github.com/andymartinez1">
              <FaGithub />
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/andymartinez2/">
              <FaLinkedin />
            </a>
          </div>
        </div>
        <div className="art">
          <img
            src={workstation}
            alt="Pixel art of a vintage computer with a terminal prompt and a potted plant"
          />
        </div>
      </section>
      <Projects featured />
    </>
  );
}
