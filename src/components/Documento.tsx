import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { temaDe } from '@/lib/tema';

/** <html> + <body> con el tema de la marca. Lo comparten la web (/es, /en) y el panel (/admin). */
export default function Documento({ l, children }: { l: Idioma; children: React.ReactNode }) {
  const tema = temaDe(NEGOCIO);
  return (
    <html lang={l} className={tema.className} style={tema.style}>
      <body className="font-sans grain" data-nivel={NEGOCIO.nivel}>
        {/* Sin JavaScript, el contenido no debe quedarse invisible esperando el revelado */}
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
