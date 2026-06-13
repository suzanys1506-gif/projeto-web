import Artigo from "./Artigo";

export default function Page() {
  return (
    <section className="space-y-8">
      {/* Introdução ao tema */}
      <div className="bg-gradient-to-r from-pink-500/10 to-violet-500/10 p-6 rounded-lg border border-pink-700/20">
        <h2 className="text-2xl font-bold text-pink-300 mb-3">
          🎮 Configurações de Acessibilidade nos Games Modernos
        </h2>
        <p className="text-white/85 leading-relaxed mb-4">
          A indústria dos videogames evoluiu significativamente em inclusão. Atualmente, a maioria dos jogos modernos inclui configurações avançadas de acessibilidade que permitem que pessoas com diferentes necessidades físicas, sensoriais e cognitivas tenham uma experiência completa e justa.
        </p>
        <p className="text-white/80 text-sm">
          Essas configurações não apenas eliminam barreiras, mas enriquecem a experiência de <strong>todos</strong> os jogadores, demonstrando que acessibilidade é um benefício universal.
        </p>
      </div>

      {/* Os 3 artigos principais sobre fontes, cores e sons */}
      <Artigo
        id="fontes"
        titulo="📝 Fontes Adaptáveis e Legibilidade"
        resumo="Os jogos modernos permitem aumentar significativamente o tamanho das fontes, ajustar a espessura do texto, melhorar o contraste entre texto e fundo, e escolher tipografias específicas. Essas mudanças facilitam enormemente a leitura para jogadores com baixa visão, disléxia ou dificuldades visuais."
      />

      <Artigo
        id="cores"
        titulo="🎨 Cores e Filtros Visuais"
        resumo="Muitos games oferecem múltiplos modos de visualização, como temas de alto contraste, modos monocromáticos e filtros específicos para diferentes tipos de daltonismo (protanopia, deuteranopia e tritanopia). Isso garante que informações críticas para o gameplay sejam sempre identificáveis por todos os jogadores."
      />

      <Artigo
        id="audio"
        titulo="🔊 Áudio, Legendas e Notificações Visuais"
        resumo="Legendas personalizáveis com tamanho ajustável, transcrição completa de diálogos e notificações visuais de sons importantes (indicadores de direção, alertas) permitem que jogadores com deficiência auditiva acompanhem a narrativa e a jogabilidade completa sem perder qualidade."
      />

      {/* Resumo geral */}
      <div className="bg-black/30 p-6 rounded-lg border border-pink-700/10 mt-6">
        <h3 className="text-lg font-semibold text-pink-300 mb-3">✨ Além de Fontes, Cores e Sons</h3>
        <ul className="space-y-2 text-white/80">
          <li>• <strong>Remapeamento de Controles:</strong> Personalização total dos botões de controle</li>
          <li>• <strong>Velocidade Ajustável:</strong> Modificação do tempo de gameplay e reações</li>
          <li>• <strong>Feedback Háptico:</strong> Vibrações personalizáveis para diferentes eventos</li>
          <li>• <strong>Modo Fácil Permanente:</strong> Sem penalidades por usar configurações facilitadas</li>
          <li>• <strong>Descrição de Áudio:</strong> Narração detalhada de cenas visuais importantes</li>
        </ul>
      </div>
    </section>
  );
}
