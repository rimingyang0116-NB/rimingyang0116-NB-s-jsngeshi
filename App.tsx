
import React, { useState, useCallback, useEffect } from 'react';
import { PaperConfig, DEFAULT_PAPER_CONFIG, StyleKey, StyleConfig, User } from './types';
import EditorPanel from './components/EditorPanel';
import PreviewPane from './components/PreviewPane';
import CodeOutput from './components/CodeOutput';
import FileProcessingCard from './components/FileProcessingCard';
import AuthModal from './components/AuthModal';
import PaymentModal from './components/PaymentModal';
import { analyzeRequirements } from './services/geminiService';
import { db } from './services/dbService';

const App: React.FC = () => {
  const [config, setConfig] = useState<PaperConfig>(DEFAULT_PAPER_CONFIG);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [requirementText, setRequirementText] = useState('');
  const [activeTab, setActiveTab] = useState<'editor' | 'code'>('editor');
  
  // Auth & Payment State
  const [user, setUser] = useState<User | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => Promise<void>) | null>(null);

  const updateStyle = useCallback((key: StyleKey, newStyle: Partial<StyleConfig>) => {
    setConfig(prev => ({
      ...prev,
      [key]: { ...prev[key], ...newStyle }
    }));
  }, []);

  const handleAnalyze = async () => {
    if (!requirementText.trim()) return;
    setIsAnalyzing(true);
    const result = await analyzeRequirements(requirementText);
    if (result) {
      const merged = { ...DEFAULT_PAPER_CONFIG };
      Object.keys(result).forEach(k => {
          const key = k as StyleKey;
          merged[key] = { ...merged[key], ...result[key] };
      });
      setConfig(merged);
    } else {
      alert('AI 解析失败，请检查输入文本。');
    }
    setIsAnalyzing(false);
  };

  const initiatePayment = (action: () => Promise<void>) => {
    setPendingAction(() => action);
    setShowPayment(true);
  };

  const confirmPayment = async () => {
    if (!user) return;
    
    // Logic for deducting balance or checking lifetime
    if (!user.isLifetime) {
      if (user.balance < 2) {
        alert('余额不足');
        return;
      }
      const updatedUser = db.updateBalance(user.email, -2);
      if (updatedUser) setUser({ ...updatedUser, isLoggedIn: true });
    }

    setShowPayment(false);
    if (pendingAction) {
      await pendingAction();
      setPendingAction(null);
    }
  };

  const handleRecharge = (amount: number) => {
    if (!user) return;
    const updatedUser = db.updateBalance(user.email, amount);
    if (updatedUser) setUser({ ...updatedUser, isLoggedIn: true });
    alert(`成功充值 ¥${amount}！`);
  };

  const handleBuyLifetime = () => {
    if (!user) return;
    const updatedUser = db.setLifetime(user.email);
    if (updatedUser) setUser({ ...updatedUser, isLoggedIn: true });
    alert(`恭喜！您已成为「就是牛」终身尊享会员，永久排版免费！`);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {!user?.isLoggedIn && <AuthModal onLogin={setUser} />}
      
      {showPayment && (
        <PaymentModal 
          balance={user?.balance || 0} 
          isLifetime={user?.isLifetime || false}
          onConfirm={confirmPayment} 
          onClose={() => setShowPayment(false)}
          onRecharge={handleRecharge}
          onBuyLifetime={handleBuyLifetime}
        />
      )}

      {/* Sleek Navigation Bar */}
      <header className="glass h-16 flex items-center justify-between px-8 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-9 h-9 bg-orange-500 rounded-xl shadow-orange-200 shadow-lg text-white">
            <i className="fas fa-bolt text-lg"></i>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-800">就是牛格式修改大师</h1>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-[0.2em] -mt-0.5">Professional Paper Formatter</p>
          </div>
        </div>

        <div className="flex items-center bg-slate-100/80 p-1 rounded-xl border border-slate-200">
          <button 
            onClick={() => setActiveTab('editor')}
            className={`px-6 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${activeTab === 'editor' ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
          >
            可视化排版设计
          </button>
          <button 
            onClick={() => setActiveTab('code')}
            className={`px-6 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 ${activeTab === 'code' ? 'bg-white text-orange-600 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
          >
            自动化脚本导出
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">我的账户</p>
            {user?.isLifetime ? (
              <p className="text-[11px] font-black text-orange-600 flex items-center gap-1 justify-end">
                <i className="fas fa-crown text-[9px]"></i> 终身尊享会员
              </p>
            ) : (
              <p className="text-[11px] font-mono text-slate-600 font-black">余额: <span className="text-orange-600">¥{user?.balance.toFixed(2) || '0.00'}</span></p>
            )}
          </div>
          <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white shadow-md ring-1 ring-slate-100 flex items-center justify-center bg-slate-50">
             {user?.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <i className="fas fa-user text-slate-200"></i>}
          </div>
          <button 
            onClick={() => setUser(null)}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 flex items-center justify-center transition-colors"
            title="退出登录"
          >
            <i className="fas fa-sign-out-alt text-xs"></i>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Control Panel */}
        <aside className="w-[420px] bg-white border-r border-slate-200 overflow-y-auto custom-scroll flex flex-col">
          <div className="p-8 space-y-10 pb-20">
            
            {/* Step 1: AI Discovery */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">第一步：AI 智能解析需求</h2>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-orange-50 rounded-full border border-orange-100">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></div>
                  <span className="text-[9px] font-bold text-orange-600">极速模式</span>
                </div>
              </div>
              <div className="group relative">
                <textarea
                  className="w-full h-28 p-4 text-xs font-medium bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-50 focus:border-orange-400 transition-all outline-none resize-none leading-relaxed placeholder:text-slate-300"
                  placeholder="粘贴学校论文要求，如：正文宋体小四，行间距1.5倍，首行缩进2字符..."
                  value={requirementText}
                  onChange={(e) => setRequirementText(e.target.value)}
                />
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !requirementText}
                  className={`absolute bottom-3 right-3 p-2 rounded-xl transition-all ${isAnalyzing || !requirementText ? 'text-slate-300' : 'text-orange-600 hover:bg-orange-50 active:scale-95'}`}
                  title="执行智能解析"
                >
                  {isAnalyzing ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-magic"></i>}
                </button>
              </div>
            </section>

            {/* Step 2: Refinement Workspace */}
            <section className="space-y-4">
              <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">第二步：精细样式调整</h2>
              <EditorPanel config={config} updateStyle={updateStyle} />
            </section>

            {/* Step 3: Deployment */}
            <section className="space-y-4">
              <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em]">第三步：一键执行排版</h2>
              <FileProcessingCard config={config} onProcessRequest={initiatePayment} isLifetime={user?.isLifetime || false} />
            </section>

          </div>
        </aside>

        {/* Right Preview Studio */}
        <main className="flex-1 bg-slate-100 overflow-y-auto custom-scroll relative p-12">
          {/* Studio HUD */}
          <div className="absolute top-6 left-12 flex gap-4 z-10">
            <div className="px-3 py-1.5 bg-white/80 backdrop-blur rounded-lg border border-slate-200 flex items-center gap-2 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span className="text-[10px] font-bold text-slate-600">实时预览已同步</span>
            </div>
          </div>

          <div className="max-w-[850px] mx-auto">
            {activeTab === 'editor' ? (
              <div className="flex flex-col gap-8 transition-all duration-500">
                 <PreviewPane config={config} />
              </div>
            ) : (
              <CodeOutput config={config} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
