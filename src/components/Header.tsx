export default function Header() {
  return (
    <header className="bg-teal-dark text-white">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
        <svg viewBox="0 0 40 40" className="w-10 h-10 shrink-0" fill="none">
          <circle cx="20" cy="20" r="18" stroke="#00b4d8" strokeWidth="2" />
          <text x="20" y="25" textAnchor="middle" fill="#00b4d8" fontSize="12" fontWeight="bold">D4L</text>
        </svg>
        <div>
          <h1 className="text-lg font-bold tracking-wide">
            <span className="text-orange">Digi</span>
            <span className="text-cyan">4</span>
            <span className="text-orange">Live</span>
          </h1>
        </div>
      </div>
      <div className="h-1 bg-cyan" />
    </header>
  );
}
