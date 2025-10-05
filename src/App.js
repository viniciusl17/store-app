import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Tag, BookOpen, Film, DollarSign, X } from "lucide-react";

const products = [
  {
    name: "Calculadora de CMV",
    icon: <Calculator size={48} />,
    description: "Ferramenta para calcular o custo de mercadoria vendida e manter o equilíbrio financeiro da loja.",
    link: "https://calculadora-cmv.vercel.app/",
    color: "from-blue-500 to-cyan-400",
  },
  {
    name: "Calculadora de Precificação",
    icon: <DollarSign size={48} />,
    description: "Descubra o preço perfeito de seus produtos, garantindo lucro e porcentagem a ser paga dos produtos.",
    link: "https://calculadordeprecoporitem.vercel.app/",
    color: "from-green-500 to-emerald-400",
  },
  {
    name: "Busca de Tags",
    icon: <Tag size={48} />,
    description: "Encontre as tags e respostas certas nos seus atendimentos de suporte.",
    link: "https://busca-tags.vercel.app/",
    color: "from-purple-500 to-pink-400",
  },
  {
    name: "Base de Conhecimento",
    icon: <BookOpen size={48} />,
    description: "Centraliza os alinhamentos e dúvidas para te ajudar a ter celeridade no atendimento aos clientes.",
    link: "https://base-conhecimento-app.vercel.app/",
    color: "from-orange-500 to-yellow-400",
  },
  {
    name: "AnotaFlix",
    icon: <Film size={48} />,
    description: "Assista e gerencie conteúdos com estilo. 'O streaming do Suporte'.",
    link: "https://streaming-suporte.netlify.app/",
    color: "from-red-500 to-pink-500",
  },
];

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-10 relative overflow-hidden">
      <h1 className="text-4xl font-bold text-white mb-12 tracking-tight">
        🖥️ Soluções para Suporte
      </h1>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-8 w-full max-w-5xl">
        {products.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ x: 10, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            onClick={() => setSelected(p)}
            className={`relative w-64 h-64 bg-gradient-to-br ${p.color} rounded-2xl shadow-xl cursor-pointer overflow-hidden group`}
          >
            <div className="absolute inset-0 flex items-center justify-center text-white transition-all duration-300 group-hover:translate-x-[-60%]">
              {p.icon}
            </div>

            <div className="absolute right-[-100%] top-0 h-full w-full bg-black/70 text-white flex items-center justify-center text-lg font-semibold transition-all duration-300 group-hover:right-0">
              {p.name}
            </div>
          </motion.div>
        ))}
      </div>


      {/* Modal lateral */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="fixed right-0 top-0 w-full sm:w-96 h-full bg-gray-900 text-white shadow-2xl p-8 flex flex-col justify-between z-50"
          >
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">{selected.name}</h2>
                <button
                  onClick={() => setSelected(null)}
                  className="text-gray-400 hover:text-white transition"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="flex justify-center mb-6">
                <div className={`p-6 rounded-full bg-gradient-to-br ${selected.color}`}>
                  {selected.icon}
                </div>
              </div>

              <p className="text-gray-300 text-center leading-relaxed mb-6">
                {selected.description}
              </p>
            </div>

            <div className="flex justify-center">
              <a
                href={selected.link}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
              >
                Acessar Aplicação
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
