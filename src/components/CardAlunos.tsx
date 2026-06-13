// import Image from "next/image"; // removido pois não utilizado

interface AlunosProps {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  nascimento: string;
  imagem?: string;
}

const Informacao = ({ label, valor }: { label: string; valor: string | number }) => (
  <div className="flex justify-between py-2 border-b border-white/10">
    <span className="font-semibold text-pink-300">{label}:</span>
    <span className="text-white/85">{valor}</span>
  </div>
);

export default function CardAlunos({
  id,
  nome,
  email,
  telefone,
  nascimento,
 
}: AlunosProps) {
  return (
    <article className="rounded-2xl border border-pink-700/20 bg-black/40 p-4 shadow-2xl hover:shadow-lg transition">
      <div className="grid grid-cols-1 gap-4 p-4">
        <div>
          <h2 className="text-2xl font-bold mb-3 text-pink-300">{nome}</h2>
          <div className="space-y-2 bg-transparent">
            <Informacao label="ID" valor={id} />
            <Informacao label="Email" valor={email} />
            <Informacao label="Telefone" valor={telefone} />
            <Informacao label="Nascimento" valor={nascimento} />
          </div>
        </div>
      </div>
    </article>
  );
}
