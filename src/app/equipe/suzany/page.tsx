import CardAlunos from "@/components/CardAlunos";

export default function Integrante01() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <CardAlunos
        id={2}
        nome={"Suzany Silva"}
        email={"suzany.msilva@aluno.educacao.pe.gov.br"}
        telefone={"81996059343"}
        nascimento={"15/04/2009"}
        
      />

      
    </div>
  );
}