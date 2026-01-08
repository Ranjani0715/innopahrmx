
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, Search, FileText, Settings, Info, Activity, Layers, Bell, User, ChevronRight } from 'lucide-react';
import HomeView from './pages/HomeView';
import HowItWorksView from './pages/HowItWorksView';
import AnalysisView from './pages/AnalysisView';
import ReportView from './pages/ReportView';
import ReportDetailsView from './pages/ReportDetailsView';
import SettingsView from './pages/SettingsView';
import AboutView from './pages/AboutView';
import DashboardView from './pages/DashboardView';
import PortfolioView from './pages/PortfolioView';
import HistoryView from './pages/HistoryView';
import { AnalysisWeights, DEFAULT_WEIGHTS, AnalysisResult } from './types';

const PublicNavbar = () => {
  const location = useLocation();
  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Explorer', path: '/analyze' },
    { label: 'Reports', path: '/history' },
    { label: 'About', path: '/about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 h-20">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-200">I</div>
          <span className="text-2xl font-black tracking-tight text-slate-900">InnoPharmX</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-bold tracking-wide uppercase transition-colors ${
                location.pathname === item.path ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link to="/dashboard" className="bg-slate-900 text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md">
          Start Evaluation
        </Link>
      </div>
    </nav>
  );
};

const DashboardSidebar = () => {
  const location = useLocation();
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <Search size={20} />, label: 'Repurposing Explorer', path: '/analyze' },
    { icon: <Activity size={20} />, label: 'Full Analysis', path: '/history' },
    { icon: <Layers size={20} />, label: 'Portfolio Comparison', path: '/portfolio' },
    { icon: <FileText size={20} />, label: 'Reports', path: '/history' },
  ];

  return (
    <aside className="w-72 bg-[#0f172a] text-slate-400 h-screen fixed left-0 top-0 flex flex-col z-[60] border-r border-slate-800">
      <div className="p-8 flex items-center gap-3 border-b border-slate-800/50 mb-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-500/20">I</div>
          <span className="text-xl font-black tracking-tight text-white">InnoPharmX</span>
        </Link>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm transition-all ${
                isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' : 'hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800/50">
        <Link to="/settings" className="flex items-center gap-4 px-4 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-800/50 hover:text-slate-200 mb-6">
          <Settings size={20} />
          Configuration
        </Link>
        <div className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 text-[10px] uppercase font-black tracking-widest text-indigo-400 mb-3">
             <Activity size={12} /> Live Engine
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[11px]">
               <span>6 Workers</span>
               <span className="text-emerald-400">Idle</span>
            </div>
            <div className="flex justify-between text-[11px]">
               <span>Pro V3</span>
               <span className="text-indigo-400">Master</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

const DashboardTopBar = () => (
  <header className="h-20 bg-white border-b border-slate-200 fixed top-0 left-72 right-0 z-50 flex items-center justify-between px-10">
    <div className="flex-1 max-w-xl">
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Global Search (drug / disease / report)..." 
          className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
        />
      </div>
    </div>
    <div className="flex items-center gap-6">
       <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
         <Bell size={20} />
         <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
       </button>
       <div className="h-8 w-px bg-slate-200"></div>
       <div className="flex items-center gap-3">
         <div className="text-right">
           <div className="text-xs font-bold text-slate-900">Dr. Sarah Thompson</div>
           <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sr. Oncologist</div>
         </div>
         <div className="w-10 h-10 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center text-slate-400">
           <User size={20} />
         </div>
       </div>
    </div>
  </header>
);

const App: React.FC = () => {
  const [weights, setWeights] = useState<AnalysisWeights>(() => {
    const saved = localStorage.getItem('innopharmx_weights');
    return saved ? JSON.parse(saved) : DEFAULT_WEIGHTS;
  });

  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>(() => {
    const saved = localStorage.getItem('innopharmx_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('innopharmx_weights', JSON.stringify(weights));
  }, [weights]);

  useEffect(() => {
    localStorage.setItem('innopharmx_history', JSON.stringify(analysisHistory));
  }, [analysisHistory]);

  const addAnalysis = (result: AnalysisResult) => {
    setAnalysisHistory([result, ...analysisHistory]);
  };

  const updateFeedback = (id: string, feedback: AnalysisResult['userFeedback']) => {
    setAnalysisHistory(prev => prev.map(item => item.id === id ? { ...item, userFeedback: feedback } : item));
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<><PublicNavbar /><HomeView /></>} />
        <Route path="/how-it-works" element={<><PublicNavbar /><HowItWorksView /></>} />
        <Route path="/about" element={<><PublicNavbar /><AboutView /></>} />

        {/* Dashboard Routes (Private Layout) */}
        <Route path="*" element={
          <div className="min-h-screen bg-slate-50 flex">
            <DashboardSidebar />
            <div className="flex-1 ml-72">
              <DashboardTopBar />
              <main className="mt-20 p-10 min-h-[calc(100vh-80px)] overflow-x-hidden">
                <Routes>
                  <Route path="/dashboard" element={<DashboardView history={analysisHistory} />} />
                  <Route path="/analyze" element={<AnalysisView weights={weights} onComplete={addAnalysis} />} />
                  <Route path="/report/:id" element={<ReportView history={analysisHistory} />} />
                  <Route path="/report/:id/details/:agentId" element={<ReportDetailsView history={analysisHistory} onFeedback={updateFeedback} />} />
                  <Route path="/portfolio" element={<PortfolioView history={analysisHistory} />} />
                  <Route path="/history" element={<HistoryView history={analysisHistory} />} />
                  <Route path="/settings" element={<SettingsView weights={weights} setWeights={setWeights} />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </main>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
};

export default App;
