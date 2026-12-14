import { projects, profile } from "../data";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

// Seção "Projetos": um cartão por projeto, com imagem, selo, tecnologias e link.
export default function Projects() {
  return (
    <section id="projetos" className="section container">
      <Reveal>
        <SectionTag>Projetos</SectionTag>
        <h2 className="title">
          O que já <span>construí</span>
        </h2>
      </Reveal>

      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.id} className="project" delay={i * 80}>
            <div className="project__media">
              <img src={p.image} alt="" loading="lazy" />
              <span className="badge">{p.badge}</span>
            </div>
            <div className="project__body">
              <p className="meta">{p.category} · {p.year}</p>
              <h3>{p.title}</h3>
              <p className="desc">{p.description}</p>
              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a className="link-arrow" href={p.url}>Ver projeto <span>→</span></a>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="center">
        <a className="btn btn--outline" href={profile.github} target="_blank" rel="noreferrer">
          Ver todos os projetos
        </a>
      </div>
    </section>
  );
}
