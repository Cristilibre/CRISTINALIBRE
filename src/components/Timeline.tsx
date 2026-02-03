import { Calendar } from 'lucide-react';

export default function Timeline() {
  const eventos = [
    { ano: '1995', titulo: 'Senadora Nacional', descripcion: 'Electa Senadora por Santa Cruz' },
    { ano: '2003', titulo: 'Primera Dama', descripcion: 'Durante la presidencia de Néstor Kirchner' },
    { ano: '2007', titulo: 'Primera Presidencia', descripcion: 'Primera mujer electa presidenta en Argentina' },
    { ano: '2011', titulo: 'Reelección', descripcion: 'Reelecta con el 54% de los votos' },
    { ano: '2015', titulo: 'Fin de Presidencia', descripcion: 'Finaliza segundo mandato presidencial' },
    { ano: '2017', titulo: 'Senadora por Buenos Aires', descripcion: 'Electa Senadora Nacional' },
    { ano: '2019', titulo: 'Vicepresidenta', descripcion: 'Asume como Vicepresidenta de la Nación' },
    { ano: '2022', titulo: 'Causa Vialidad', descripcion: 'Condena a 6 años de prisión' },
    { ano: '2023', titulo: 'Confirmación de condena', descripcion: 'Corte Suprema confirma sentencia' },
  ];

  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Línea de Tiempo</h2>
          <p className="text-slate-600 text-lg">Principales hitos en su trayectoria política y judicial</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#75AADB] to-[#0F2C59]"></div>

          <div className="space-y-12">
            {eventos.map((evento, index) => (
              <div
                key={index}
                className={`flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col`}
              >
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="bg-slate-50 rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold text-[#0F2C59] mb-2">{evento.titulo}</h3>
                    <p className="text-slate-700">{evento.descripcion}</p>
                  </div>
                </div>

                <div className="relative flex items-center justify-center w-full md:w-2/12 my-4 md:my-0">
                  <div className="w-16 h-16 bg-[#0F2C59] rounded-full flex items-center justify-center shadow-xl z-10 border-4 border-white">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute top-20 bg-[#75AADB] text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg">
                    {evento.ano}
                  </div>
                </div>

                <div className="w-full md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
