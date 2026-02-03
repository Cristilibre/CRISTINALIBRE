import { AlertCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-3 mb-6">
          <AlertCircle className="w-6 h-6 text-[#75AADB]" />
          <h3 className="text-xl font-semibold">Información Legal</h3>
        </div>
        <div className="bg-slate-800 rounded-xl p-6 text-center border border-slate-700">
          <p className="text-slate-300 mb-2">
            <strong className="text-white">Disclaimer:</strong> Este es un proyecto escolar con fines
            educativos e informativos.
          </p>
          <p className="text-slate-400 text-sm">
            Los datos presentados están basados en información pública disponible en medios de comunicación
            y fuentes oficiales. Este sitio no tiene afiliación política ni emite juicios de valor.
            Su propósito es exclusivamente académico.
          </p>
        </div>
        <div className="text-center mt-8 text-slate-500 text-sm">
          <p>Proyecto Académico 2026 - Información actualizada en tiempo real</p>
        </div>
      </div>
    </footer>
  );
}
