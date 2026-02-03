import { User, Briefcase, GraduationCap, MapPin, Scale } from 'lucide-react';

export default function Biografia() {
  const causasJudiciales = [
    {
      nombre: 'Causa Vialidad',
      estado: 'Condena confirmada',
      descripcion: 'Administración fraudulenta',
      pena: '6 años de prisión e inhabilitación',
      estadoColor: 'bg-red-100 text-red-800',
    },
    {
      nombre: 'Causa Hotesur',
      estado: 'En proceso',
      descripcion: 'Lavado de activos',
      pena: 'Pendiente',
      estadoColor: 'bg-yellow-100 text-yellow-800',
    },
    {
      nombre: 'Memorándum con Irán',
      estado: 'Sobreseída',
      descripcion: 'Encubrimiento',
      pena: 'Archivo de causa',
      estadoColor: 'bg-green-100 text-green-800',
    },
    {
      nombre: 'Dólar Futuro',
      estado: 'Sobreseída',
      descripcion: 'Administración fraudulenta',
      pena: 'Archivo de causa',
      estadoColor: 'bg-green-100 text-green-800',
    },
    {
      nombre: 'Los Sauces',
      estado: 'En proceso',
      descripcion: 'Lavado de activos',
      pena: 'Pendiente',
      estadoColor: 'bg-yellow-100 text-yellow-800',
    },
  ];

  return (
    <section id="biografia" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">
          Datos Biográficos y Políticos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-6 h-6 text-[#0F2C59]" />
              <h3 className="font-semibold text-slate-900">Nacimiento</h3>
            </div>
            <p className="text-2xl font-bold text-[#75AADB]">19 de febrero</p>
            <p className="text-slate-600">1953</p>
            <p className="text-sm text-slate-500 mt-1">La Plata, Buenos Aires</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="w-6 h-6 text-[#0F2C59]" />
              <h3 className="font-semibold text-slate-900">Profesión</h3>
            </div>
            <p className="text-xl font-bold text-[#75AADB]">Abogada</p>
            <p className="text-slate-600 text-sm mt-2">Universidad Nacional de La Plata</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="w-6 h-6 text-[#0F2C59]" />
              <h3 className="font-semibold text-slate-900">Presidencia</h3>
            </div>
            <p className="text-xl font-bold text-[#75AADB]">2007 - 2015</p>
            <p className="text-slate-600 text-sm mt-2">Dos mandatos consecutivos</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-6 h-6 text-[#0F2C59]" />
              <h3 className="font-semibold text-slate-900">Vicepresidencia</h3>
            </div>
            <p className="text-xl font-bold text-[#75AADB]">2019 - 2023</p>
            <p className="text-slate-600 text-sm mt-2">Gobierno de Alberto Fernández</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#0F2C59] px-8 py-6">
            <div className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-white" />
              <h3 className="text-2xl font-bold text-white">Situación Judicial - Causas Principales</h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Causa</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Descripción</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Estado</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Pena/Resolución</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {causasJudiciales.map((causa, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-900">{causa.nombre}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{causa.descripcion}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${causa.estadoColor}`}>
                        {causa.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{causa.pena}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-[#75AADB] to-[#0F2C59] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Trayectoria Política</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-lg">Senadora Nacional</h4>
              <p className="text-slate-100 text-sm">
                Por Santa Cruz (1995-2007) y Buenos Aires (2017-2019, 2023-presente)
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-lg">Primera Dama</h4>
              <p className="text-slate-100 text-sm">
                Durante la presidencia de Néstor Kirchner (2003-2007)
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-lg">Partido Político</h4>
              <p className="text-slate-100 text-sm">
                Frente para la Victoria / Unión por la Patria
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
