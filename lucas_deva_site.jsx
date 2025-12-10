import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="w-full h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Lucas Déva</h1>
        <p className="text-lg md:text-2xl mt-4 opacity-80 max-w-2xl">
          DJ, Produtor & Vocalista de Música Eletrônica Melódica
        </p>
        <div className="mt-8 flex gap-4 flex-wrap justify-center">
          <a
            href="#music"
            className="px-6 py-3 bg-white text-black rounded-2xl font-semibold hover:bg-gray-200 transition"
          >
            Ouvir Música
          </a>
          <a
            href="#bio"
            className="px-6 py-3 border border-white rounded-2xl font-semibold hover:bg-white hover:text-black transition"
          >
            Sobre Mim
          </a>
        </div>
      </section>

      {/* BIO */}
      <section id="bio" className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Biografia</h2>
        <p className="text-lg opacity-90 leading-relaxed">
          Lucas Déva é um DJ, produtor e cantor brasileiro de música eletrônica (EDM),
          conhecido por seu estilo melódico, emotivo e cheio de vida — mesclando calor,
          nostalgia e melancolia em cada produção. Destaque por faixas como 
          <strong> "High"</strong>, <strong> "Till The Sun Comes (Radio Mix)"</strong>,
          <strong> "My Ghost"</strong> e <strong> "Falling Love"</strong>, além do EP
          <strong> "Echoes Of Paradise"</strong>.
        </p>
      </section>

      {/* MUSIC */}
      <section id="music" className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Músicas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <a className="bg-neutral-900 p-6 rounded-2xl shadow hover:opacity-80 transition" href="https://open.spotify.com" target="_blank">
            <h3 className="text-2xl font-semibold mb-2">Spotify</h3>
            <p className="opacity-70">Ouça minha discografia completa.</p>
          </a>
          <a className="bg-neutral-900 p-6 rounded-2xl shadow hover:opacity-80 transition" href="https://soundcloud.com" target="_blank">
            <h3 className="text-2xl font-semibold mb-2">SoundCloud</h3>
            <p className="opacity-70">Faixas, remixes e previews exclusivos.</p>
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Contato</h2>
        <p className="text-lg opacity-90 mb-4">Para bookings, parcerias ou press:</p>
        <p className="text-lg font-semibold">lucasdevaofficial@gmail.com</p>
      </section>

      <footer className="py-8 text-center opacity-40 text-sm">
        © {new Date().getFullYear()} Lucas Déva. Todos os direitos reservados.
      </footer>
    </main>
  );
}
