import { skillGroups } from "../data";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import useInView from "../hooks/useInView";

// Um cartão de habilidade. A barra "enche" quando o cartão entra na tela:
// ela começa com width 0 e vai para `level`% via transição de CSS.
function SkillCard({ skill }) {
  const [ref, visible] = useInView(0.3);
  return (
    <li ref={ref} className="skill">
      <div className="skill__top">
        <span className="skill__icon">{skill.icon}</span>
        <strong>{skill.name}</strong>
        {skill.learning && <span className="chip">aprendendo</span>}
      </div>
      <div className="bar">
        <div className="bar__fill" style={{ width: visible ? `${skill.level}%` : "0%" }} />
      </div>
    </li>
  );
}

// Seção "Habilidades": percorre os grupos de data.js (Front-end, Ferramentas...).
export default function Skills() {
  return (
    <section id="habilidades" className="section container">
      <Reveal>
        <SectionTag>Habilidades</SectionTag>
        <h2 className="title">
          Tecnologias que <span>utilizo e aprendo</span>
        </h2>
      </Reveal>

      {skillGroups.map((group) => (
        <div key={group.title} className="skill-group">
          <h3 className="group-title">
            <i className={group.active ? "dot dot--on" : "dot"} />
            {group.title}
          </h3>
          <ul>
            {group.items.map((s) => (
              <SkillCard key={s.name} skill={s} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
