import { useEffect, useRef, useState } from "react";

// Devolve [ref, visivel]. Quando o elemento entra na tela, visivel vira true
// (uma vez só). Serve para a animação de "aparecer" e para encher as barras.
export default function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}
