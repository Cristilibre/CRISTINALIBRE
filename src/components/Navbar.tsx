interface NavbarProps {
  onNavigate: (section: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  return (
    <nav className="bg-[#0F2C59] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold tracking-wide">Perfil Informativo</h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => onNavigate('biografia')}
                className="hover:bg-[#75AADB] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Biografía
              </button>
              <button
                onClick={() => onNavigate('legal')}
                className="hover:bg-[#75AADB] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Situación Legal
              </button>
              <button
                onClick={() => onNavigate('timeline')}
                className="hover:bg-[#75AADB] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Línea de Tiempo
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
