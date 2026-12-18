import Link from 'next/link';

export default function NoEncontrado() {
  return (
    <main className="min-h-[80svh] grid place-items-center px-6 text-center">
      <div>
        <p className="etiqueta mb-3">404</p>
        <h1 className="titulo text-6xl">Aquí no hay nada</h1>
        <Link href="/" className="mt-8 min-h-12 inline-flex items-center px-6 rounded-marca bg-acento text-sobre-acento text-xs font-semibold uppercase tracking-[0.18em]">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
