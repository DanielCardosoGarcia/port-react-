import { profile, stats } from "../data";

// Primeira dobra: selo de disponibilidade, apresentação, botões e números.
export default function Hero() {
  return (
    <section id="inicio" className="hero container">
      <span className="tag-pill tag-pill--mono"><i />{profile.status}</span>

      <h1 className="hero__title">
        Olá, eu sou <br /> {profile.name} <span className="wave">👋</span>
      </h1>

      <p className="hero__text">
        Estudante de <strong>Engenharia de Software</strong> e desenvolvedor em
        formação, apaixonado por tecnologia, desenvolvimento de software e
        criação de experiências digitais.
      </p>

      <div className="hero__actions">
        <a className="btn btn--solid" href="#projetos">Ver projetos →</a>
        <a className="btn btn--outline" href="#contato">Entrar em contato</a>
      </div>

      <dl className="stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.value}</dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
