import Link from "next/link";

export default function Equipe() {
  return (
    <section className="mt-12 p-6 bg-white/5 rounded-lg border border-pink-700/20">
      <div className="flex items-center gap-3 mb-4">
        <svg className="w-6 h-6 text-pink-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 12a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0 2c-2.667 0-8 1.334-8 4v2h16v-2c0-2.666-5.333-4-8-4z" />
        </svg>
        <h2 className="text-2xl font-bold text-pink-300">👥 Nossa Equipe</h2>
      </div>

      <p className="text-white/85 mb-4 leading-relaxed">
        Este projeto educativo foi desenvolvido por alunos do <strong>ETE</strong> com o objetivo de demonstrar a importância crucial das configurações de acessibilidade na indústria dos videogames modernos. Nosso foco é mostrar como <strong>fontes, cores e sons</strong> podem ser personalizados para incluir todos os jogadores.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-black/20 rounded-lg border border-pink-700/10">
          <h3 className="font-semibold text-pink-300 mb-2">🎯 Objetivo Principal</h3>
          <p className="text-sm text-white/75">
            Criar uma plataforma educativa que explora como os games modernos implementam acessibilidade através de ajustes de fontes, filtros de cores personalizados e opções de áudio adaptáveis, promovendo inclusão e igualdade.
          </p>
        </div>

        <div className="p-4 bg-black/20 rounded-lg border border-pink-700/10">
          <h3 className="font-semibold text-pink-300 mb-2">🌟 Tema do Projeto</h3>
          <p className="text-sm text-white/75">
            <strong>"Configurações de Acessibilidade nos Games Modernos"</strong> - Enfatizando como os desenvolvedoras mudam fontes, cores e sons para incluir todos.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-pink-500/5 to-violet-500/5 p-4 rounded-lg border border-pink-700/15">
        <h3 className="font-semibold text-pink-200 mb-3">📊 Aspectos Abordados:</h3>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-white/80">
          <div>✓ Tamanho e estilo de fontes ajustáveis</div>
          <div>✓ Filtros de cores e modo daltonismo</div>
          <div>✓ Legendas e transcrições de áudio</div>
          <div>✓ Notificações visuais de sons</div>
          <div>✓ Remapeamento de controles</div>
          <div>✓ Feedback háptico personalizado</div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-black/20 rounded-lg border border-pink-700/10">
        <p className="text-center text-sm text-white/70">
          📍 <Link href="/equipe" className="text-pink-300 hover:text-pink-200 underline font-semibold">
            Conheça os integrantes da equipe
          </Link>
        </p>
      </div>
    </section>
  );
}
