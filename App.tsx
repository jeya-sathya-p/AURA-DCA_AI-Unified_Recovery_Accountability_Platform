
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  Search, 
  Bell,
  Cpu,
  ArrowRight,
  Info,
  ExternalLink,
  ChevronRight,
  X
} from 'lucide-react';
import { MOCK_DCAS, MOCK_CASES } from './constants';
import { DCAPartner, CollectionCase, RiskCategory } from './types';
import { StatCard } from './components/StatCard';
import { getAuraInsights } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cases' | 'partners'>('dashboard');
  const [cases, setCases] = useState<CollectionCase[]>(MOCK_CASES);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CollectionCase | null>(null);
  const [analysisStep, setAnalysisStep] = useState<string>('');

  const handleNewCase = async () => {
    setIsAnalysing(true);
    setAnalysisStep('Ingesting document data...');
    
    // Simulate real-world diversity in case generation
    const industries = ["Technology", "Healthcare", "Manufacturing", "Retail", "Real Estate"];
    const regions = ["North America", "EMEA", "APAC", "LATAM"];
    
    const newCaseBase = {
      customerName: ["Nexa Logistics", "AeroDynamics", "BioPure Labs", "Quantum Retail"][Math.floor(Math.random() * 4)],
      amount: Math.floor(Math.random() * 150000) + 10000,
      daysOverdue: Math.floor(Math.random() * 180) + 30,
      industry: industries[Math.floor(Math.random() * industries.length)],
      region: regions[Math.floor(Math.random() * regions.length)]
    };

    try {
      setTimeout(() => setAnalysisStep('Running Recovery Intelligence Scoring (RIS)...'), 800);
      const insights = await getAuraInsights(newCaseBase);
      
      setTimeout(() => setAnalysisStep('Mapping Dynamic SLA Strategy...'), 1600);
      
      const fullCase: CollectionCase = {
        ...newCaseBase,
        id: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
        status: 'Pending',
        ris: insights
      };
      
      setTimeout(() => {
        setCases([fullCase, ...cases]);
        setIsAnalysing(false);
        setAnalysisStep('');
      }, 2200);
    } catch (err) {
      console.error("AI Analysis failed", err);
      setIsAnalysing(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col border-r border-slate-800 shadow-2xl z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Cpu size={24} className="text-white" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight block">AURA-DCA</span>
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Enterprise AI</span>
          </div>
        </div>
        
        <nav className="flex-1 mt-4 px-4 space-y-1">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'cases', icon: FileText, label: 'Recovery Cases' },
            { id: 'partners', icon: Users, label: 'DCA Partners' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 scale-[1.02]' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Node Status</p>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
            </div>
            <p className="text-xs text-slate-300 font-medium">Gemini 3 Pro Active</p>
            <div className="mt-3 w-full bg-slate-700 h-1 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full w-[85%]"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {activeTab === 'dashboard' ? 'Executive Insights' : activeTab === 'cases' ? 'Recovery Orchestration' : 'Partner Governance'}
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {activeTab === 'dashboard' ? 'Real-time recovery health and AI forecasting' : activeTab === 'cases' ? 'Manage and score debt collection portfolios' : 'Audit and optimize DCA network performance'}
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full border border-slate-200 shadow-inner">
              <Search className="text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Search global records..." 
                className="bg-transparent border-none text-xs focus:outline-none w-48 font-medium"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="h-10 w-10 p-0.5 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full rounded-full bg-white" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1600px] mx-auto w-full">
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Top Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Total Under Recovery" value="$2.48M" trend="+12%" icon={<TrendingUp size={20}/>} />
                <StatCard label="Avg. Recovery Prob." value="68.4%" trend="-2.1%" icon={<Cpu size={20}/>} />
                <StatCard label="Network RHI" value="84/100" trend="+4%" icon={<CheckCircle2 size={20}/>} />
                <StatCard label="Critical Escalations" value="14" trend="+3" icon={<ShieldAlert size={20}/>} />
              </div>

              {/* Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Partner Performance Benchmark</h3>
                      <p className="text-xs text-slate-500">Recovery Health Index (RHI) across active DCA network</p>
                    </div>
                    <select className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 outline-none">
                      <option>Last 30 Days</option>
                      <option>Last 90 Days</option>
                    </select>
                  </div>
                  <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MOCK_DCAS}>
                        <defs>
                          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#818cf8" />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#64748b'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#64748b'}} domain={[0, 100]} />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                        />
                        <Bar dataKey="rhi" radius={[6, 6, 0, 0]} barSize={40}>
                          {MOCK_DCAS.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.rhi > 80 ? 'url(#barGradient)' : '#cbd5e1'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    Recent AI Scoring <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] uppercase tracking-wider">Live</span>
                  </h3>
                  <div className="space-y-4">
                    {cases.slice(0, 4).map((c) => (
                      <div 
                        key={c.id} 
                        onClick={() => setSelectedCase(c)}
                        className="p-4 bg-slate-50 hover:bg-white hover:shadow-md hover:border-indigo-200 border border-slate-100 rounded-2xl transition-all cursor-pointer group"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-bold text-slate-900 text-sm group-hover:text-indigo-600">{c.customerName}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            c.ris.category === RiskCategory.LOW ? 'bg-emerald-100 text-emerald-700' :
                            c.ris.category === RiskCategory.MEDIUM ? 'bg-amber-100 text-amber-700' :
                            'bg-rose-100 text-rose-700'
                          }`}>
                            {c.ris.category}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500">
                          <p>${c.amount.toLocaleString()} • {c.daysOverdue} days</p>
                          <p className="font-bold">{(c.ris.probability * 100).toFixed(0)}% Prob.</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setActiveTab('cases')} className="w-full mt-6 py-3 text-sm text-indigo-600 font-bold border-2 border-indigo-50 rounded-2xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
                    All Active Cases <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cases' && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Portfolio Orchestration</h2>
                  <p className="text-slate-500 text-sm">Real-time risk scoring and dynamic SLA management</p>
                </div>
                <button 
                  onClick={handleNewCase}
                  disabled={isAnalysing}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-3 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-xl shadow-indigo-200 group active:scale-95"
                >
                  {isAnalysing ? (
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span className="animate-pulse">{analysisStep || 'AURA Analyzing...'}</span>
                    </div>
                  ) : (
                    <>
                      <Cpu size={18} className="group-hover:rotate-12 transition-transform" />
                      Ingest & Score Case
                    </>
                  )}
                </button>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Entity & Origin</th>
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Exposure</th>
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Intelligence Profile</th>
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Orchestrated SLA</th>
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lifecycle</th>
                        <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {cases.map((c) => (
                        <tr key={c.id} className="hover:bg-indigo-50/30 transition-colors group cursor-default">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-bold group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                {c.customerName.charAt(0)}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900">{c.customerName}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">{c.industry} • {c.region}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <p className="text-sm font-bold text-slate-900">${c.amount.toLocaleString()}</p>
                            <p className="text-[10px] text-slate-400">{c.daysOverdue} days overdue</p>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex flex-col gap-1.5">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                  c.ris.category === RiskCategory.LOW ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                                  c.ris.category === RiskCategory.MEDIUM ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 
                                  'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'
                                }`}></div>
                                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tighter">{c.ris.category} RISK</span>
                              </div>
                              <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-1000 ${
                                    c.ris.category === RiskCategory.LOW ? 'bg-emerald-500' :
                                    c.ris.category === RiskCategory.MEDIUM ? 'bg-amber-500' : 'bg-rose-500'
                                  }`}
                                  style={{ width: `${c.ris.probability * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 shadow-sm">
                              {c.ris.suggestedSLA}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg ${
                              c.status === 'Active' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-slate-50 text-slate-400 border border-slate-100'
                            }`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <button 
                              onClick={() => setSelectedCase(c)}
                              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-200"
                            >
                              <Info size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'partners' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Governance & Allocations</h2>
                  <p className="text-slate-500 text-sm">DCA Network Audit and Health Index monitoring</p>
                </div>
                <div className="flex gap-2">
                  <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-100">
                    Network Capacity: 84%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {MOCK_DCAS.map((dca) => (
                  <div key={dca.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-1 transition-all duration-300">
                    {/* Decorative pattern */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-bl-full -mr-10 -mt-10 group-hover:bg-indigo-100/50 transition-colors"></div>
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{dca.name}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                          <FileText size={14} className="text-slate-400" />
                          {dca.activeCases} Portfolio Units
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-black text-indigo-600 tracking-tighter">{dca.rhi}</div>
                        <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">RHI Rating</div>
                      </div>
                    </div>
                    
                    <div className="space-y-6 relative z-10">
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-2">
                          <span className="text-slate-500 uppercase">Operational Success Rate</span>
                          <span className="text-indigo-600">{(dca.successRate * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-50">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-full transition-all duration-1000 shadow-[0_0_10px_rgba(99,102,241,0.3)]" 
                            style={{ width: `${dca.successRate * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Audit Status</p>
                          <p className="text-xs font-bold text-emerald-600">Compliant</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Avg. Resolution</p>
                          <p className="text-xs font-bold text-slate-900">22 Days</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-8 flex items-center gap-4 relative z-10">
                      <button className="flex-1 text-xs font-bold py-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors">
                        View Audits
                      </button>
                      <button className="flex-1 text-xs font-bold py-3.5 bg-indigo-600 rounded-2xl text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
                        Adjust Allocation
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Case Details Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-12">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedCase(null)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900">{selectedCase.customerName}</h3>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
                    {selectedCase.id}
                  </span>
                </div>
                <p className="text-slate-500 font-medium">Detailed Recovery Analysis & AI Reasoning</p>
              </div>
              <button onClick={() => setSelectedCase(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Recovery Intelligence Score</p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-24">
                      <svg className="w-full h-full" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100" strokeWidth="3" />
                        <circle cx="18" cy="18" r="16" fill="none" 
                          className={`${
                            selectedCase.ris.category === RiskCategory.LOW ? 'stroke-emerald-500' :
                            selectedCase.ris.category === RiskCategory.MEDIUM ? 'stroke-amber-500' : 'stroke-rose-500'
                          }`} 
                          strokeWidth="3" 
                          strokeDasharray={`${selectedCase.ris.probability * 100}, 100`} 
                          strokeLinecap="round" 
                          transform="rotate(-90 18 18)" 
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-black text-slate-900 tracking-tighter">{(selectedCase.ris.probability * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 uppercase">{selectedCase.ris.category} RISK</p>
                      <p className="text-xs text-slate-500 mt-1">Confidence Interval: 94.2%</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Dyn-SLA Assignment</p>
                  <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                    <p className="text-indigo-700 font-bold text-lg mb-1">{selectedCase.ris.suggestedSLA}</p>
                    <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle2 size={12} /> Auto-Optimized strategy
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">AURA Reasoning Engine</p>
                <div className="space-y-4">
                  {selectedCase.ris.reasoning.map((reason, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                      <div className="mt-1 w-5 h-5 bg-white rounded-lg border border-slate-200 flex items-center justify-center flex-shrink-0 text-indigo-600 shadow-sm">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-slate-700 font-medium leading-relaxed">{reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                  <ExternalLink size={14} /> View Historical Payment Patterns
                </div>
                <button className="text-sm font-bold text-indigo-600 hover:underline">Download Comprehensive Report</button>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
              <button className="flex-1 bg-white border border-slate-200 py-3.5 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all">
                Manual Override
              </button>
              <button className="flex-1 bg-indigo-600 py-3.5 rounded-2xl font-bold text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
                Confirm Allocation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Innovation Panel */}
      <div className="fixed bottom-8 right-8 w-80 bg-white/90 backdrop-blur-md border border-slate-200 rounded-3xl shadow-2xl overflow-hidden hidden xl:block border-l-4 border-l-indigo-500 group hover:scale-[1.02] transition-all duration-300">
        <div className="p-5 bg-indigo-50/50 border-b border-indigo-100 flex items-center justify-between">
          <h4 className="text-[10px] font-black text-indigo-900 uppercase tracking-widest flex items-center gap-2">
            <Cpu size={14} className="animate-pulse text-indigo-500" /> AURA Insights Core
          </h4>
          <div className="flex gap-1">
             <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
             <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
             <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-xs text-slate-700 leading-relaxed font-medium italic">
            "AURA-DCA is currently moving 14 high-value cases to <span className="text-indigo-600 font-bold">Aggressive SLAs</span> based on dynamic payment behavior patterns detected across the retail sector in EMEA."
          </p>
          <div className="mt-5 pt-5 border-t border-slate-200 flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Engine Ver: 1.0.4-MVP</span>
            <button className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-widest underline decoration-2 underline-offset-4">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
