"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Search, MapPin, Globe, Shield, Activity, Cpu, Server, Crosshair, Map, LocateFixed, Code2, Coffee, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-md rounded-2xl border border-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.05)]">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-r-2 border-b-2 border-cyan-400 rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-l-2 border-t-2 border-purple-500 rounded-full animate-[spin_2s_reverse_infinite]"></div>
        <Map className="absolute inset-0 m-auto text-cyan-400 w-6 h-6 animate-pulse" />
      </div>
      <p className="text-cyan-400 animate-pulse font-mono tracking-widest text-sm uppercase">Initializing Geospatial Uplink</p>
    </div>
  )
});

interface IPData {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  latitude: number;
  longitude: number;
  org: string;
  asn: string;
  error?: boolean;
  reason?: string;
  utc_offset?: string;
  version?: string;
}

export default function Home() {
  const [ipData, setIpData] = useState<IPData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState<'info' | 'raw'>('info');
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const fetchIPInfo = async (ip: string = "") => {
    setLoading(true);
    setErrorMsg("");
    try {
      const url = ip ? `/api/ip?ip=${ip}` : '/api/ip';
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.error) {
        setErrorMsg(data.reason || "Failed to locate IP. Address may be invalid or reserved.");
        setIpData(null);
      } else {
        setIpData(data);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network anomaly detected: Failed to fetch coordinate data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIPInfo(); // Fetch current user IP on mount
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchIPInfo(searchQuery.trim());
    } else {
      fetchIPInfo(); // Re-fetch current IP if blank
    }
  };

  const DataField = ({ icon: Icon, label, value }: { icon: any, label: string, value: string | React.ReactNode }) => (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-300 group">
      <div className="p-2 rounded-lg bg-slate-900 group-hover:bg-cyan-950/50 transition-colors">
        <Icon className="w-5 h-5 text-cyan-400" />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-mono tracking-wider uppercase mb-1">{label}</p>
        <p className="text-slate-100 font-medium">{value}</p>
      </div>
    </div>
  );

  return (
    <main className="flex-1 relative overflow-hidden flex flex-col">
      <div className="scanline" />

      {/* Donate Modal */}
      {isDonateModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030712]/80 backdrop-blur-sm px-4">
          <div className="bg-slate-900 border border-slate-700/50 rounded-3xl p-6 shadow-2xl relative max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsDonateModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-[#ffdd00]/10 rounded-full flex items-center justify-center mb-4">
                <Coffee className="w-7 h-7 text-[#ffdd00]" />
              </div>
              <h3 className="text-2xl font-black text-white mb-2 font-sans tracking-tight">Buy me a coffee</h3>
              <p className="text-sm text-slate-400 mb-6 font-medium">Support the project and keep the geospatial data flowing seamlessly.</p>
              
              <div className="p-3 bg-white rounded-2xl mb-6 shadow-[0_0_20px_rgba(255,221,0,0.15)] flex flex-col items-center gap-2">
                <Image unoptimized src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://buymeacoffee.com/trong" alt="Donate QR" width={200} height={200} className="rounded-xl" />
                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Scan to support</span>
              </div>
              
              <a 
                href="https://buymeacoffee.com/trong" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 bg-[#ffdd00] hover:bg-[#ffc800] text-black font-extrabold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#ffdd00]/20 hover:shadow-[#ffdd00]/40 transform hover:-translate-y-0.5"
              >
                buymeacoffee.com/trong <ExternalLink className="w-4 h-4 text-black/80" />
              </a>
            </div>
          </div>
        </div>
      )}
      
      {/* Background visual effects */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="container mx-auto px-4 py-6 md:py-10 flex-1 flex flex-col gap-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-transparent blur-3xl rounded-full"></div>
          
          <div className="flex items-center gap-4 z-10">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-20 rounded-full animate-pulse"></div>
              <Image src="/logo.png" alt="MacroBase Logo" width={56} height={56} className="rounded-xl relative z-10 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 tracking-tight">MacroBase</h1>
              <p className="text-slate-400 text-sm font-mono tracking-widest uppercase flex items-center gap-2">
                <Activity className="w-3 h-3 text-cyan-400" /> Global Data Network
              </p>
            </div>
          </div>

          <div className="flex w-full md:w-auto flex-col sm:flex-row items-center gap-4 relative z-10">
            <form onSubmit={handleSearch} className="w-full sm:w-[400px] relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-cyan-500/70 group-focus-within:text-cyan-400 transition-colors" />
              </div>
              <input
                type="text"
                className="w-full pl-12 pr-[120px] py-4 bg-slate-900/50 border border-slate-700/80 rounded-xl focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/80 outline-none text-slate-100 placeholder-slate-500 font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] transition-all duration-300"
                placeholder="Enter IP address (e.g., 8.8.8.8)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute inset-y-2 right-2 px-4 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2"
              >
                <Crosshair className="w-4 h-4" /> Locate
              </button>
            </form>
            <button 
              onClick={() => setIsDonateModalOpen(true)}
              className="w-full sm:w-auto h-[58px] px-6 bg-[#ffdd00]/10 hover:bg-[#ffdd00]/20 text-[#ffdd00] border border-[#ffdd00]/30 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 font-semibold shrink-0"
            >
              <Coffee className="w-5 h-5 relative top-[-1px]" />
              <span className="inline">Donate</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[500px]">
          
          {/* Info Sidebar */}
          <div className="lg:col-span-1 glass-panel rounded-2xl p-6 flex flex-col border-t border-t-cyan-500/20">
            <div className="flex items-center justify-between mx-1 mb-6 pb-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                <Server className="w-5 h-5 text-cyan-400" /> Node Telemetry
              </h2>
              <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                <button onClick={() => setActiveTab('info')} className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${activeTab === 'info' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400 hover:text-slate-200'}`}>Visual</button>
                <button onClick={() => setActiveTab('raw')} className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${activeTab === 'raw' ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-400 hover:text-slate-200'}`}>Raw Data</button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                  <Cpu className="w-10 h-10 animate-pulse text-cyan-500/50" />
                  <p className="font-mono text-sm tracking-widest uppercase animate-pulse">Establishing Connection...</p>
                </div>
              ) : errorMsg ? (
                <div className="h-full flex flex-col items-center justify-center text-red-400 bg-red-950/20 rounded-xl p-6 text-center border border-red-500/20">
                  <Shield className="w-12 h-12 mb-4 text-red-500/60" />
                  <p className="font-semibold">{errorMsg}</p>
                </div>
              ) : ipData ? (
                activeTab === 'info' ? (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-cyan-950/50 to-slate-900 border border-cyan-500/20 mb-6 relative overflow-hidden group">
                      <div className="absolute -right-6 -top-6 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl group-hover:bg-cyan-400/30 transition-all duration-500"></div>
                      <p className="text-xs text-cyan-400/80 font-mono tracking-wider uppercase mb-1">Target Address</p>
                      <p className="text-4xl font-black tracking-tight text-white">{ipData.ip}</p>
                      {ipData.version && <span className="inline-block mt-2 px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded border border-slate-700 font-mono">{ipData.version}</span>}
                    </div>

                    <DataField icon={MapPin} label="Location" value={`${ipData.city || 'Unknown'}, ${ipData.region || 'Unknown'}`} />
                    <DataField icon={Globe} label="Country" value={ipData.country_name || 'Unknown'} />
                    <DataField icon={LocateFixed} label="Coordinates" value={
                      <span className="font-mono text-cyan-300">
                        {ipData.latitude?.toFixed(4)}, {ipData.longitude?.toFixed(4)}
                      </span>
                    } />
                    <DataField icon={Server} label="ISP / Organization" value={ipData.org || 'Unknown'} />
                    <DataField icon={Activity} label="ASN" value={ipData.asn || 'Unknown'} />
                  </div>
                ) : (
                   <div className="bg-[#0b1120] p-4 rounded-xl border border-slate-700/50 font-mono text-xs text-emerald-400 overflow-x-auto h-full shadow-inner animate-in fade-in duration-300">
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-700/50 text-slate-400">
                      <Code2 className="w-4 h-4" /> JSON Response
                    </div>
                    <pre>{JSON.stringify(ipData, null, 2)}</pre>
                  </div>
                )
              ) : null}
            </div>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-2 glass-panel rounded-2xl p-2 relative overflow-hidden border-t border-t-purple-500/20 group">
            <div className="absolute inset-0 border-2 border-cyan-500/0 group-hover:border-cyan-500/20 transition-all duration-500 rounded-2xl z-50 pointer-events-none"></div>
            
            {ipData && ipData.latitude && ipData.longitude ? (
               <MapComponent 
                 lat={ipData.latitude} 
                 lng={ipData.longitude} 
                 popupText={`${ipData.ip} - ${ipData.city}, ${ipData.country_name}`}
               />
            ) : (
              <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-900 rounded-xl relative overflow-hidden">
                <div className="absolute w-[200vw] h-[200vw] top-[-50vw] left-[-50vw] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-slate-900/5 to-transparent animate-[spin_60s_linear_infinite] pointer-events-none"></div>
                <MapPin className="w-12 h-12 text-slate-700 mb-4" />
                <p className="text-slate-500 font-mono uppercase tracking-widest text-sm">Awaiting target coordinates</p>
              </div>
            )}
            
            {/* Overlay grid lines */}
            <div className="absolute inset-0 pointer-events-none z-40 opacity-20" style={{
              backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>

        </div>
      </div>
    </main>
  );
}
