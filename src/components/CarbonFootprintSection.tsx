export default function CarbonFootprintSection() {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 bg-cyan-light flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-cyan/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-teal">Carbon Footprint</h2>
      </div>
      <div className="px-5 py-4">
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500 text-sm">Meat</span>
          <span className="text-sm text-gray-400 italic">Data not yet available</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-500 text-sm">Milk</span>
          <span className="text-sm text-gray-400 italic">Data not yet available</span>
        </div>
      </div>
    </section>
  );
}
