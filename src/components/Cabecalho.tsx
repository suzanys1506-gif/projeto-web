export default function Cabecalho() {
  return (
    <header className="py-8 border-b border-pink-700/10 bg-gradient-to-r from-pink-500/5 to-transparent">
      <div className="max-w-7xl mx-auto px-6 site-container flex items-center gap-4">
        <svg className="w-8 h-8 text-pink-300" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
        </svg>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-pink-300">
            Acessibilidade nos Games Modernos
          </h1>
          <p className="text-sm mt-2 text-white/80 font-medium">
            Como os jogos atuais mudam <span className="text-pink-200">fontes</span>, <span className="text-pink-200">cores</span> e <span className="text-pink-200">sons</span> para incluir todos os jogadores
          </p>
        </div>

        <div className="hidden sm:flex gap-3 items-center pl-4 border-l border-pink-700/20">
          <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">Projeto Educativo</span>
        </div>
      </div>
    </header>
  );
}
