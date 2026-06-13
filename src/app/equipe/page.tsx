import CardAlunos from "@/components/CardAlunos";
import Link from "next/link";

export default function EquipePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-white">
      <section className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black mb-3 text-pink-300">Equipe</h1>
        <p className="text-base md:text-lg max-w-3xl mx-auto text-white/80">Conheça os integrantes do projeto.</p>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/equipe/Pedrog" className="block">
            <CardAlunos
              id={1}
              nome={"Pedro Guilherme"}
              email={"pedro.gsrocha6@aluno.educacao.pe.gov.br"}
              telefone={"81992354696"}
              nascimento={"14/07/2010"}
            />
          </Link>

          <Link href="/equipe/suzany" className="block">
            <CardAlunos
              id={2}
              nome={"Suzany Silva"}
              email={"suzany.msilva@aluno.educacao.pe.gov.br"}
              telefone={"81996059343"}
              nascimento={"15/04/2009"}
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
