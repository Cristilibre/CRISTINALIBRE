import { useEffect, useState } from 'react';
import { Clock, Calendar, TrendingUp } from 'lucide-react';

const FECHA_INICIO = new Date('2026-01-01T00:00:00');
const DURACION_CONDENA_ANOS = 6;

interface TimeData {
  transcurrido: {
    anos: number;
    dias: number;
    horas: number;
    minutos: number;
    segundos: number;
    totalDias: number;
  };
  restante: {
    anos: number;
    dias: number;
    horas: number;
    minutos: number;
    segundos: number;
    totalDias: number;
  };
  porcentajeCompletado: number;
}

export default function MonitorLegal() {
  const [timeData, setTimeData] = useState<TimeData>({
    transcurrido: { anos: 0, dias: 0, horas: 0, minutos: 0, segundos: 0, totalDias: 0 },
    restante: { anos: 0, dias: 0, horas: 0, minutos: 0, segundos: 0, totalDias: 0 },
    porcentajeCompletado: 0,
  });

  useEffect(() => {
    const calcularTiempos = () => {
      const ahora = new Date();
      const fechaFin = new Date(FECHA_INICIO);
      fechaFin.setFullYear(fechaFin.getFullYear() + DURACION_CONDENA_ANOS);

      const diferenciaTranscurrida = ahora.getTime() - FECHA_INICIO.getTime();
      const diferenciaRestante = fechaFin.getTime() - ahora.getTime();
      const duracionTotal = fechaFin.getTime() - FECHA_INICIO.getTime();

      const calcularTiempo = (diferencia: number) => {
        const segundos = Math.floor(diferencia / 1000);
        const minutos = Math.floor(segundos / 60);
        const horas = Math.floor(minutos / 60);
        const dias = Math.floor(horas / 24);
        const anos = Math.floor(dias / 365);

        return {
          anos,
          dias: dias % 365,
          horas: horas % 24,
          minutos: minutos % 60,
          segundos: segundos % 60,
          totalDias: dias,
        };
      };

      const transcurrido = diferenciaTranscurrida > 0 ? calcularTiempo(diferenciaTranscurrida) : calcularTiempo(0);
      const restante = diferenciaRestante > 0 ? calcularTiempo(diferenciaRestante) : calcularTiempo(0);
      const porcentaje = Math.min(100, Math.max(0, (diferenciaTranscurrida / duracionTotal) * 100));

      setTimeData({
        transcurrido,
        restante,
        porcentajeCompletado: porcentaje,
      });
    };

    calcularTiempos();
    const intervalo = setInterval(calcularTiempos, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <section id="legal" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Monitor Legal - Causa Vialidad</h2>
          <p className="text-slate-300 text-lg">
            Seguimiento en tiempo real de la prisión domiciliaria
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-8 h-8 text-[#75AADB]" />
              <h3 className="text-2xl font-bold text-white">Tiempo Transcurrido</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-[#75AADB] mb-1">
                  {timeData.transcurrido.anos}
                </div>
                <div className="text-sm text-slate-400">Años</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-[#75AADB] mb-1">
                  {timeData.transcurrido.dias}
                </div>
                <div className="text-sm text-slate-400">Días</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-[#75AADB] mb-1">
                  {timeData.transcurrido.horas}
                </div>
                <div className="text-sm text-slate-400">Horas</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-[#75AADB] mb-1">
                  {timeData.transcurrido.minutos}
                </div>
                <div className="text-sm text-slate-400">Minutos</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-[#75AADB] mb-1">
                  {timeData.transcurrido.segundos}
                </div>
                <div className="text-sm text-slate-400">Segundos</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-8 h-8 text-amber-400" />
              <h3 className="text-2xl font-bold text-white">Tiempo Restante</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-1">
                  {timeData.restante.anos}
                </div>
                <div className="text-sm text-slate-400">Años</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-1">
                  {timeData.restante.dias}
                </div>
                <div className="text-sm text-slate-400">Días</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-4xl font-bold text-amber-400 mb-1">
                  {timeData.restante.horas}
                </div>
                <div className="text-sm text-slate-400">Horas</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">
                  {timeData.restante.minutos}
                </div>
                <div className="text-sm text-slate-400">Minutos</div>
              </div>
              <div className="bg-slate-950 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">
                  {timeData.restante.segundos}
                </div>
                <div className="text-sm text-slate-400">Segundos</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-8 h-8 text-green-400" />
            <h3 className="text-2xl font-bold text-white">Progreso de Condena</h3>
          </div>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-300 font-semibold">Porcentaje Completado</span>
              <span className="text-3xl font-bold text-green-400">
                {timeData.porcentajeCompletado.toFixed(2)}%
              </span>
            </div>
            <div className="w-full h-8 bg-slate-950 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-1000 ease-out flex items-center justify-end pr-3"
                style={{ width: `${timeData.porcentajeCompletado}%` }}
              >
                {timeData.porcentajeCompletado > 10 && (
                  <span className="text-xs font-bold text-white">
                    {timeData.porcentajeCompletado.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-center">
            <div className="bg-slate-950 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Fecha Inicio</div>
              <div className="text-white font-semibold">
                {FECHA_INICIO.toLocaleDateString('es-AR')}
              </div>
            </div>
            <div className="bg-slate-950 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Duración</div>
              <div className="text-white font-semibold">{DURACION_CONDENA_ANOS} años</div>
            </div>
            <div className="bg-slate-950 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Días Transcurridos</div>
              <div className="text-white font-semibold">{timeData.transcurrido.totalDias}</div>
            </div>
            <div className="bg-slate-950 rounded-lg p-4">
              <div className="text-sm text-slate-400 mb-1">Días Restantes</div>
              <div className="text-white font-semibold">{timeData.restante.totalDias}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
