import { User } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-shrink-0">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#75AADB] to-[#0F2C59] p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center">
                <User className="w-24 h-24 text-[#0F2C59]" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl font-bold text-slate-900 mb-2">
              Cristina Fernández de Kirchner
            </h1>
            <p className="text-2xl text-[#0F2C59] font-semibold mb-6">
              Ex Presidenta y Ex Vicepresidenta de la Nación Argentina
            </p>
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
              Abogada y política argentina que ejerció la presidencia de la Nación durante dos
              mandatos consecutivos (2007-2015), siendo la primera mujer reelecta en dicho cargo
              en Argentina. Posteriormente, se desempeñó como Vicepresidenta de la Nación
              (2019-2023). Su trayectoria política incluye cargos como Senadora Nacional por
              la provincia de Santa Cruz y por Buenos Aires.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
