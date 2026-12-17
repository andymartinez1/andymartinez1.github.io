import { ArrowUpRight } from 'lucide-react';
import { FaGithub, FaYoutube } from 'react-icons/fa';
import budget from '../assets/img/projects/budget-app.webp';
import products from '../assets/img/projects/product-management-system.webp';
import wardrobe from '../assets/img/projects/wardrobe-inventory.webp';

const projects = [
  {
    title: 'Product Management System',
    repo: 'ProductManagementSystem',
    image: products,
    description:
      'Warehouse teams can track stock by SKU and location, with role-based access for employees and administrators.',
    tags: ['ASP.NET Blazor', 'Identity', 'EF Core', 'SQL Server'],
    demo: 'https://www.youtube.com/watch?v=thTlFYW68hw',
  },
  {
    title: 'Budget App',
    repo: 'Budget-App',
    image: budget,
    description:
      'Record income and expenses, group purchases by category, and see how spending changes over time.',
    tags: ['ASP.NET Core MVC', 'Identity', 'SQL Server', 'xUnit'],
  },
  {
    title: 'Wardrobe Inventory',
    repo: 'WardrobeInventory',
    image: wardrobe,
    description:
      'Build a visual catalog of your wardrobe. Upload photos, edit item details, and browse your collection.',
    tags: ['Blazor', '.NET 11', 'EF Core', 'SQL Server'],
  },
];
const github = 'https://github.com/andymartinez1';
export default function Projects({ featured = false }) {
  return (
    <section id="projects" className={featured ? 'featured' : 'page'}>
      <div className="section-title">
        {featured ? <h2>Selected projects</h2> : <h1>Projects</h1>}
        <a href={github}>
          All on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="grid">
        {projects.map(({ title, repo, image, description, tags, demo }) => {
          const url = github + '/' + repo;
          return (
            <article key={repo}>
              <a href={url} className="preview">
                <img src={image} alt={title + ' preview'} />
              </a>
              <div className="details">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="links">
                  <a href={url}>
                    <FaGithub /> Source code
                  </a>
                  {demo && (
                    <a href={demo}>
                      <FaYoutube /> Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
