interface ArtigoProps {
  id: string;
  titulo: string;
  resumo: string;
}

export default function Artigo({
  id,
  titulo,
  resumo,
}: ArtigoProps) {
  return (
    <article
      id={id}
      className="bg-white/5 p-6 rounded-lg shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-3 flex items-center">
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 10c0-1.657 1.343-3 3-3h6c1.657 0 3 1.343 3 3v1c0 1.657-1.343 3-3 3h-1v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-1H9c-1.657 0-3-1.343-3-3v-1zM9 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
        </svg>
        {titulo}
      </h2>

      <p className="mb-4" style={{ color: 'var(--muted)' }}>
        {resumo}
      </p>

      <button className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg transition font-semibold text-white">
        Ler mais
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </article>
  );
}
