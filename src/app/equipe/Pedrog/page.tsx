import CardAlunos from "@/components/CardAlunos";

export default function Integrante01() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <CardAlunos
        id={1}
        nome={"Pedro Guilherme"}
        email={"pedro.gsrocha6@aluno.educacao.pe.gov.br"}
        telefone={"81992354696"}
        nascimento={"14/07/2010"}
      />
    </div>
  );
}