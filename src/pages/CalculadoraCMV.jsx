import { Link } from "react-router-dom";

export default function CalculadoraCMV() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
      <h1 className="text-3xl font-bold mb-4">Calculadora de CMV</h1>
      <p className="mb-6 text-gray-300">Em breve: ferramenta Jedi para calcular o Custo de Mercadoria Vendida.</p>
      <Link to="https://calculadora-cmv.vercel.app/" className="text-blue-400 hover:underline">← Voltar</Link>
    </div>
  );
}
