import { profile } from "../data";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

// Chamada final para contato: três botões (e-mail, LinkedIn e GitHub).
export default function Contact() {
  return (
    <section id="contato" className="section container">
      <Reveal className="contact">
        <SectionTag>Contato</SectionTag>
        <h2 className="title title--center">
          Vamos construir algo <br /> <span>juntos?</span>
        </h2>
        <p className="body-text center-text">
          Estou aberto a projetos, colaborações e oportunidades de aprendizado.
        </p>
        <div className="contact__actions">
          <a className="btn btn--solid" href={`mailto:${profile.email}`}>Enviar email</a>
          <a className="btn btn--outline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn--outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </Reveal>
    </section>
  );
}
