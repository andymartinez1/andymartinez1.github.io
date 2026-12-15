import { Database, Server, PanelsTopLeft } from 'lucide-react';
import resume from '../assets/files/Andrew-Martinez-Resume.pdf';

export default function About() {
  return (
    <section className="page">
      <h1>About me</h1>
      <p className="bio">
        I got my start with Java and JavaScript. Building APIs led me to Spring and Node.js, and I
        picked up React and Angular so people could interact with the systems I built.
      </p>
      <div className="grid">
        <article className="details">
          <Server />
          <h2>Backend</h2>
          <p>
            I build REST APIs with input validation, error handling, and role-based access. I use
            JWT and OAuth for authentication and authorization.
          </p>
          <strong>Java · Spring · Node.js · C# · .NET · Python</strong>
        </article>
        <article className="details">
          <PanelsTopLeft />
          <h2>Frontend</h2>
          <p>
            I connect interfaces to APIs and work with both client-side and server-side rendering. I
            also use Bootstrap and Tailwind for styling.
          </p>
          <strong>HTML · CSS · JavaScript · TypeScript · React · Angular · Thymeleaf</strong>
        </article>
        <article className="details">
          <Database />
          <h2>Data & infrastructure</h2>
          <p>
            I choose between SQL and NoSQL based on the data an application needs. I also work with
            microservices, containers, and CI/CD pipelines.
          </p>
          <strong>SQL Server · PostgreSQL · MongoDB · Docker · Kubernetes · AWS</strong>
        </article>
      </div>
      <h2>What I’m learning</h2>
      <p className="bio">
        I’m exploring where AI can save time in my development workflow. When I learn a new tool, I
        like to understand the underlying concepts first.
      </p>
      <a href={resume} className="button">
        View resume
      </a>
    </section>
  );
}
