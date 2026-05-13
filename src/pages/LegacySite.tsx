import { LEGACY_SITE_DATA, BRAND_INFO } from '../data/mockData';

interface LegacySiteProps {
  setIsLegacyMode: (val: boolean) => void;
}

export default function LegacySite({ setIsLegacyMode }: LegacySiteProps) {
  return (
    <div className="min-h-screen bg-[#e5e5e5] text-black font-mono text-sm p-2 sm:p-4 selection:bg-blue-300">
      
      {/* Simulation Wrapper */}
      <div className="max-w-5xl mx-auto bg-white border-2 border-gray-500 p-4 shadow-md">
        
        {/* Outdated Header Style */}
        <div className="bg-gradient-to-b from-[#003366] to-[#005599] text-white p-4 flex flex-col sm:flex-row justify-between items-center border-b-4 border-orange-500">
          <div>
            <h1 className="text-xl font-bold tracking-tighter">{BRAND_INFO.name}.COM CORPORATE SITE</h1>
            <p className="text-xs text-yellow-300">Enterprise Solutions Integration Frameworks</p>
          </div>
          <div className="mt-2 sm:mt-0 text-right">
            <span className="text-xs bg-red-600 px-2 py-0.5 font-bold animate-pulse text-white inline-block">v3.4 Legacy Build</span>
            <p className="text-[10px] text-gray-200 mt-1">Best viewed in 1024x768 resolution</p>
          </div>
        </div>

        {/* Ticker banner */}
        <div className="bg-yellow-100 border-y border-yellow-400 py-1.5 px-2 text-xs text-black my-1 font-bold">
          <p className="truncate">⚡ {LEGACY_SITE_DATA.newsTicker}</p>
        </div>

        {/* Action strip to toggle out */}
        <div className="bg-amber-200/60 p-3 my-2 text-center rounded border border-amber-400">
          <p className="text-xs text-amber-950 font-sans">
            ⚠️ <strong>UX Alert:</strong> You are viewing the simulated old clunky interface. Navigation is cluttered, whitespace is omitted, and content hierarchy is flat.
          </p>
          <button
            onClick={() => setIsLegacyMode(false)}
            className="mt-2 bg-indigo-600 text-white font-sans font-bold px-4 py-1.5 rounded text-xs hover:bg-indigo-700 shadow"
          >
            ✨ Click Here to View the Premium Redesigned UX ✨
          </button>
        </div>

        {/* Cluttered Table Layout Container */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-3">
          
          {/* Crowded Sidebar Navigation */}
          <div className="bg-gray-100 p-2 border border-gray-300 h-fit">
            <div className="bg-[#003366] text-white text-xs font-bold p-1">
              QUICK NAV LINKS
            </div>
            <ul className="space-y-1 text-xs mt-2 font-sans">
              {LEGACY_SITE_DATA.headerLinks.map((link, idx) => (
                <li key={idx} className="border-b border-gray-200 pb-1">
                  <a href="#_" onClick={(e) => e.preventDefault()} className="text-blue-800 underline hover:text-red-600 block">
                    ► {link}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-2 border-t border-gray-300 text-[11px] text-gray-600">
              <p className="font-bold">CLIENT PORTAL ACCESS</p>
              <input type="text" placeholder="Username" className="w-full p-1 my-1 border text-xs" disabled />
              <input type="password" placeholder="Password" className="w-full p-1 my-1 border text-xs" disabled />
              <button className="bg-gray-300 text-black border border-gray-500 px-2 py-0.5 text-xs w-full mt-1 hover:bg-gray-400" disabled>
                Login to Gateway
              </button>
            </div>

            <div className="mt-4 bg-yellow-50 p-2 border border-yellow-300 text-[10px]">
              <p className="font-bold text-red-600">Need Urgent Support?</p>
              <p>Contact standard systems operator at {BRAND_INFO.phone} or dispatch physical forms to {BRAND_INFO.address}.</p>
            </div>
          </div>

          {/* Main Dense Content Block */}
          <div className="md:col-span-3 space-y-4 font-sans text-xs">
            
            <div className="border border-gray-400 p-3 bg-gray-50">
              <h2 className="text-base font-bold text-[#003366]">{LEGACY_SITE_DATA.heroTitle}</h2>
              <p className="mt-2 text-gray-800 leading-normal">
                {LEGACY_SITE_DATA.heroBody}
              </p>
              <p className="mt-2 text-gray-800 leading-normal">
                Our legacy protocols operate natively with flat table storage systems and physical disc replication. To review the comparative speed metrics, please inspect the table elements directly underneath. No visual transitions or real-time query parameters are active.
              </p>
            </div>

            {/* Outdated Table UI */}
            <div>
              <h3 className="text-sm font-bold bg-gray-200 p-1 border-y border-gray-400">Available Software Modules Matrix</h3>
              <table className="w-full border-collapse border border-gray-400 text-left mt-2 text-xs">
                <thead>
                  <tr className="bg-gray-300 text-black font-mono">
                    <th className="border border-gray-400 p-1.5">Module ID</th>
                    <th className="border border-gray-400 p-1.5">Technical Execution Overview</th>
                    <th className="border border-gray-400 p-1.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {LEGACY_SITE_DATA.clunkyFeatures.map((feat, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="border border-gray-400 p-1.5 font-bold font-mono text-blue-900">{feat.title}</td>
                      <td className="border border-gray-400 p-1.5">{feat.desc}</td>
                      <td className="border border-gray-400 p-1.5 text-green-700 font-bold">ONLINE</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Flat block of dense text simulating lack of scannable components */}
            <div className="border border-gray-300 p-3">
              <h4 className="font-bold underline text-red-800">IMPORTANT NOTICE REGARDING INTEGRATION ACCESSIBILITY</h4>
              <p className="mt-1 text-gray-700 text-[11px] leading-tight">
                Users seeking to extract platform design components must submit hard copy requests via physical terminal input. Visual enhancements such as soft drop shadows, accessible color sizing, transparent backgrounds, and responsive mobile alignment are explicitly omitted in this legacy design standard. Conversion targets are secondary to absolute textual storage volume. If button clicking triggers unexpected visual shifts, ensure proper CSS caching overrides are disabled inside the host environment.
              </p>
            </div>

            {/* Clunky Forms */}
            <div className="border border-blue-900 p-3 bg-blue-50/50">
              <h4 className="font-bold text-[#003366] text-xs">QUICK CONTACT INQUIRY SUBMISSION FORM</h4>
              <div className="mt-2 space-y-2">
                <div>
                  <label className="block text-[11px] font-bold">Full Name (Required):</label>
                  <input type="text" className="w-full border border-gray-500 p-1 text-xs" defaultValue="Tester Prototype" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold">Inquiry Type code:</label>
                  <select className="w-full border border-gray-500 p-1 text-xs">
                    <option>General system failure inquiry</option>
                    <option>Manual compact disc shipment request</option>
                    <option>ODBC binding error resolution</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold">Message block body:</label>
                  <textarea rows={3} className="w-full border border-gray-500 p-1 text-xs" defaultValue="Please upgrade this software interface layout immediately. The cognitive load is extreme." />
                </div>
                <button 
                  type="button" 
                  onClick={() => alert("Simulated Form submit: Please switch to the Modern Redesigned interface for instant live interactions.")}
                  className="bg-[#003366] text-white px-3 py-1 text-xs font-bold border-2 border-black hover:bg-blue-800"
                >
                  Submit Inquiry via Standard HTTP POST
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 pt-3 border-t-2 border-gray-400 text-center text-xs text-gray-500 font-mono">
          <p>Auraflow Legacy Frameworks v3.4 Copyright © 2004-2018. All code files compiled strictly for desktop terminals.</p>
          <p className="mt-1 text-[10px]">No adaptive layout containers active. Press the button above to switch to premium SaaS layout mode.</p>
        </div>

      </div>
    </div>
  );
}
