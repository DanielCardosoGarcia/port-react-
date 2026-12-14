import useInView from "../hooks/useInView";

// Envolve qualquer conteúdo e aplica fade-in quando ele aparece na tela.
// "as" troca a tag HTML; "delay" (ms) escalona a entrada de itens em lista.
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
