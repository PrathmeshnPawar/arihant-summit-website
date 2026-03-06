// components/StatsSection.tsx
const stats = [
  { label: "Companies", value: "50+", icon: "🏢" },
  { label: "Sectors", value: "8+", icon: "📈" },
  { label: "Format", value: "Zoom Live", icon: "🎥" },
  { label: "Days", value: "4 Full Days", icon: "🗓️" },
];

export default function StatsSection() {
  return (
    <div className="container mx-auto px-6 -mt-12 relative z-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div key={item.label} className="bg-white p-8 shadow-xl rounded-lg border-b-4 border-orange-500 hover:-translate-y-1.25 transition-transform">
            <span className="text-3xl mb-2 block">{item.icon}</span>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-tighter">{item.label}</p>
            <p className="text-3xl font-black text-[#003366]">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}