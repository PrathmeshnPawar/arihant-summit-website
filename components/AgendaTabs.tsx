import Link from 'next/link';

interface AgendaItem {
  time: string;
  event: string;
  company: string;
  type: 'SME' | 'Mainboard' | 'Unlisted';
  link: string;
}

const AGENDA_DATA: Record<string, AgendaItem[]> = {
  sme: [
    { time: "10:00 AM", event: "Inaugural Keynote: The SME Revolution", company: "Arihant Research", type: "SME", link: "https://zoom.us/j/example1" },
    { time: "11:30 AM", event: "Emerging Tech & Platforms", company: "Unlisted Tech Corp", type: "Unlisted", link: "https://zoom.us/j/example2" },
    { time: "02:00 PM", event: "Manufacturing Alpha: SME Spotlight", company: "Precision Engineering Ltd", type: "SME", link: "https://zoom.us/j/example3" },
  ],
  mainboard: [
    { time: "10:00 AM", event: "Blue Chip Outlook 2026", company: "Banking Giants", type: "Mainboard", link: "https://zoom.us/j/example4" },
    { time: "12:00 PM", event: "Infrastructure & Energy Pivot", company: "Global Infra Ltd", type: "Mainboard", link: "https://zoom.us/j/example5" },
    { time: "04:00 PM", event: "Closing Bell: Market Liquidity", company: "Exchanges Board", type: "Mainboard", link: "https://zoom.us/j/example6" },
  ]
};

export default function AgendaTabs({ activeTab }: { activeTab: string }) {
  const currentData = AGENDA_DATA[activeTab] || AGENDA_DATA.sme;

  return (
    <div className="w-full">
      {/* 2D Styled Tab Switcher */}
      <div className="flex justify-center md:justify-start gap-2 mb-10 p-1 bg-gray-100 rounded-xl w-fit">
        <Link
          href="?tab=sme"
          scroll={false}
          className={`px-8 py-3 rounded-lg font-bold text-sm transition-all ${
            activeTab === 'sme' 
              ? 'bg-[#003366] text-white shadow-lg' 
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          MAR 6: SME & UNLISTED
        </Link>
        <Link
          href="?tab=mainboard"
          scroll={false}
          className={`px-8 py-3 rounded-lg font-bold text-sm transition-all ${
            activeTab === 'mainboard' 
              ? 'bg-[#003366] text-white shadow-lg' 
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          MAR 9-11: MAINBOARD
        </Link>
      </div>

      {/* Agenda List with 2D Accent Borders */}
      <div className="grid gap-4">
        {currentData.map((item, index) => (
          <div 
            key={index}
            className="group bg-white border border-gray-100 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between hover:border-orange-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all"
          >
            <div className="flex items-start md:items-center gap-6">
              <div className="flex flex-col items-center justify-center min-w-25 py-2 bg-blue-50 rounded-lg text-[#003366]">
                <span className="text-xs font-black uppercase tracking-widest opacity-60">Time</span>
                <span className="font-bold text-sm">{item.time}</span>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    item.type === 'SME' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">| Sector Wise Deep Dive</span>
                </div>
                <h4 className="text-xl font-bold text-[#003366] group-hover:text-orange-600 transition-colors">
                  {item.event}
                </h4>
                <p className="text-gray-500 font-medium">{item.company}</p>
              </div>
            </div>

            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <a 
                href={item.link}
                target="_blank"
                className="flex items-center gap-2 text-sm font-bold text-[#003366] border-2 border-[#003366] px-6 py-2 rounded-full hover:bg-[#003366] hover:text-white transition-all"
              >
                Join Session
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14m-7-7 7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
      
      {/* Registration CTA for every section as requested */}
      <div className="mt-12 p-8 bg-linear-to-r from-[#003366] to-[#004d99] rounded-3xl text-white flex flex-col md:flex-row items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Secure your spot for the {activeTab === 'sme' ? 'SME' : 'Mainboard'} sessions</h3>
          <p className="text-blue-100 opacity-80">Limited slots available for interactive Q&A with management.</p>
        </div>
        <a 
          href="https://forms.gle/tgNcN97Ha6GcFxVy8"
          className="mt-6 md:mt-0 bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-xl font-black transition-all shadow-lg hover:scale-105"
        >
          REGISTER NOW
        </a>
      </div>
    </div>
  );
}