"use client";

import { motion } from "framer-motion";
import { Play, Video, Tv, Camera, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          src="https://cdn.pixabay.com/vimeo/323523223/video-18624.mp4?width=1280"
        />
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            WETV PRODUÇÃO
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-2xl max-w-2xl mx-auto mb-8 text-gray-300"
          >
            Realizando o seu sonho através da transmissão ao vivo e produção audiovisual de alto impacto.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-red-600 px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto"
          >
            <Play size={20} /> Assista nossos projetos
          </motion.button>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-12 text-red-500">Nossos Serviços</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <ServiceCard
            icon={<Video size={40} />}
            title="Transmissão ao Vivo"
            description="Transmissões profissionais com múltiplas câmeras, drone e equipe técnica completa."
          />
          <ServiceCard
            icon={<Camera size={40} />}
            title="Produção de Vídeos"
            description="Criação de comerciais, videoclipes e documentários com qualidade cinematográfica."
          />
          <ServiceCard
            icon={<Tv size={40} />}
            title="Eventos e Esportes"
            description="Cobertura total de eventos esportivos, shows e casamentos com edição em tempo real."
          />
        </div>
      </section>

      {/* Depoimento */}
      <section className="py-24 bg-black text-center border-t border-gray-800">
        <Sparkles className="mx-auto mb-6 text-yellow-400" size={40} />
        <h2 className="text-3xl font-bold mb-4">“Transformamos ideias em grandes transmissões.”</h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Nossa equipe une tecnologia, criatividade e fé para entregar experiências que conectam pessoas e emoções.
        </p>
      </section>

      {/* Rodapé */}
      <footer className="bg-gray-950 text-gray-400 py-8 text-center text-sm border-t border-gray-800">
        <p>© 2025 WETV Produção — Todos os direitos reservados.</p>
        <p className="mt-2">Desenvolvido com ❤️ e propósito.</p>
      </footer>
    </main>
  );
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-red-600/30 transition-all"
    >
      <div className="flex justify-center mb-4 text-red-500">{icon}</div>
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}

