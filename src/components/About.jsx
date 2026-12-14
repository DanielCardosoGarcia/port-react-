import { quickFacts, values, profile } from "../data";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

// Seção "Sobre": cartão estilo código, foto, texto, resumo e valores.
export default function About() {
  return (
    <section id="sobre" className="section container">
      <Reveal>
        <div className="code-card" aria-hidden="true">
          <div className="code-card__dots"><i /><i /><i /></div>
          <pre>{`const developer = {
   nome: "${profile.name}",
   curso: "Eng. de Software",
   periodo: 2,
   foco: "Front-end",
   status: "disponível",
}`}</pre>
          <p className="code-card__prompt">▶ pronto para construir</p>
        </div>

        <div className="photo">
          <img src="/daniel.jpg" alt={`Foto de ${profile.name}`} />
        </div>
      </Reveal>

      <Reveal>
        <SectionTag>Sobre</SectionTag>
        <h2 className="title">
          Construindo meu caminho no <span>desenvolvimento de software</span>
        </h2>
        <p className="body-text">
          Sou estudante de <strong>Engenharia de Software</strong> e atualmente
          estou construindo meus conhecimentos no desenvolvimento de aplicações
          e soluções tecnológicas. Tenho interesse principalmente em{" "}
          <strong>desenvolvimento Front-end</strong>, experiências digitais e
          criação de sistemas que possam resolver problemas reais.
        </p>
        <p className="body-text">
          Minha jornada com computação começou em 2026 e, mesmo no início da
          graduação, já tive experiências em projetos reais — contribuindo para
          o <strong>Navega</strong> (Everest) e o sistema da{" "}
          <strong>Plus Mídia</strong>.
        </p>
      </Reveal>

      <div className="facts">
        {quickFacts.map((f, i) => (
          <Reveal key={f.title} className="card card--small" delay={i * 80}>
            <span className="emoji">{f.icon}</span>
            <strong>{f.title}</strong>
            <small>{f.text}</small>
          </Reveal>
        ))}
      </div>

      <div className="values">
        {values.map((v, i) => (
          <Reveal key={v.title} className="card" delay={i * 80}>
            <span className="emoji">{v.icon}</span>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
