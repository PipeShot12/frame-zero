import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

export default function FrameZeroLanding() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 md:px-20 py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">
          <div>
            <div className="inline-block border border-zinc-700 bg-zinc-900/70 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-zinc-300 mb-6">
              Comunidad audiovisual para principiantes
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-none mb-8 tracking-tight">
              FRAME
              <span className="block text-zinc-500">ZERO</span>
            </h1>

            <p className="text-zinc-300 text-lg md:text-2xl leading-relaxed max-w-xl mb-10">
              Aprende cine, grabación y contenido digital creando proyectos reales desde cero.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300 shadow-2xl">
                Unirme al proyecto
              </button>

              <button className="border border-zinc-700 bg-zinc-900/50 px-8 py-4 rounded-2xl hover:bg-zinc-800 transition duration-300">
                Ver trabajos
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-zinc-700 to-zinc-900 blur-3xl opacity-40 rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop"
              alt="Producción cinematográfica"
              className="relative rounded-[2rem] shadow-2xl border border-zinc-800 object-cover h-[650px] w-full"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 md:px-20 py-28 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-zinc-500 mb-5 text-sm">
            ¿Qué es Frame Zero?
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Una comunidad para aprender audiovisuales haciendo.
          </h2>

          <p className="text-zinc-400 text-xl leading-relaxed max-w-4xl mx-auto">
            Frame Zero es una mini productora audiovisual creada para personas que quieren comenzar en el mundo del cine, videoclips y creación de contenido sin necesidad de equipos costosos ni experiencia previa.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-20 py-28 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-8 mb-16">
            <div>
              <p className="uppercase tracking-[0.3em] text-zinc-500 mb-4 text-sm">
                Lo que podrás hacer
              </p>

              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Aprende trabajando en proyectos reales.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Rodajes reales',
                desc: 'Participa en cortos, videoclips, entrevistas y contenido para redes.',
              },
              {
                title: 'Aprende todos los roles',
                desc: 'Prueba dirección, cámara, edición, sonido y producción.',
              },
              {
                title: 'Construye portafolio',
                desc: 'Crea experiencia práctica para futuros proyectos o trabajos.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-zinc-950 border border-zinc-800 rounded-[2rem] p-10 hover:border-zinc-600 hover:-translate-y-2 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center font-black text-xl mb-8 group-hover:scale-110 transition">
                  0{index + 1}
                </div>

                <h3 className="text-3xl font-bold mb-5 leading-tight">
                  {item.title}
                </h3>

                <p className="text-zinc-400 text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET */}
      <section className="px-6 md:px-20 py-28 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"
              alt="Equipo audiovisual"
              className="rounded-[2rem] border border-zinc-800 shadow-2xl object-cover h-[600px] w-full"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-zinc-500 mb-4 text-sm">
              Público objetivo
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-10">
              Pensado para quienes quieren empezar desde cero.
            </h2>

            <div className="space-y-5 text-zinc-300 text-xl">
              <div className="border border-zinc-800 rounded-2xl p-5 bg-black/40">
                Personas sin experiencia audiovisual.
              </div>

              <div className="border border-zinc-800 rounded-2xl p-5 bg-black/40">
                Estudiantes de cine y contenido digital.
              </div>

              <div className="border border-zinc-800 rounded-2xl p-5 bg-black/40">
                Creadores de contenido para redes.
              </div>

              <div className="border border-zinc-800 rounded-2xl p-5 bg-black/40">
                Personas que quieran crear portafolio.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 md:px-20 py-28 bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-zinc-500 mb-4 text-sm">
            Beneficios
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-16">
            Crece mientras creas.
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              'Experiencia real',
              'Trabajo colaborativo',
              'Aprendizaje práctico',
              'Portafolio profesional',
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-10 hover:border-zinc-600 transition"
              >
                <p className="text-2xl font-bold leading-snug">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="px-6 md:px-20 py-32 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-4xl mx-auto bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-10 md:p-16 shadow-2xl">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-zinc-500 mb-4 text-sm">
              Únete a la comunidad
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empieza tu camino audiovisual.
            </h2>

            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Déjanos tus datos y participa en futuros proyectos, prácticas y producciones.
            </p>
          </div>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Nombre completo"
              className="w-full bg-black border border-zinc-700 rounded-2xl px-6 py-5 text-lg outline-none focus:border-white transition"
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              className="w-full bg-black border border-zinc-700 rounded-2xl px-6 py-5 text-lg outline-none focus:border-white transition"
            />

            <input
              type="text"
              placeholder="¿Qué quieres aprender?"
              className="w-full bg-black border border-zinc-700 rounded-2xl px-6 py-5 text-lg outline-none focus:border-white transition"
            />

            <textarea
              rows={5}
              placeholder="Cuéntanos sobre ti"
              className="w-full bg-black border border-zinc-700 rounded-2xl px-6 py-5 text-lg outline-none focus:border-white transition"
            />

            <button className="w-full bg-white text-black py-5 rounded-2xl text-lg font-black hover:scale-[1.01] transition duration-300">
              Quiero unirme a Frame Zero
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-12 text-center bg-black">
        <h3 className="text-3xl font-black tracking-tight mb-3">
          FRAME ZERO
        </h3>

        <p className="text-zinc-500 text-lg">
          Aprende creando. Empieza desde cero.
        </p>
      </footer>
    </div>
  );
}

