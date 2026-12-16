interface StatCardProps {
  titulo: string;
  valor: number | string;
  subtitulo?: string;
}

export default function StatCard({ titulo, valor, subtitulo }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-sm text-gray-500 font-medium mb-1">{titulo}</p>
      <p className="text-4xl font-semibold font-head text-gray-900">{valor}</p>
      {subtitulo && <p className="text-xs text-gray-400 mt-1.5">{subtitulo}</p>}
    </div>
  );
}
