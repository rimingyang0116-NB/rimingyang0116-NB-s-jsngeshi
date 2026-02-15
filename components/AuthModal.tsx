
import React, { useState } from 'react';
import { User } from '../types';
import { db } from '../services/dbService';

interface AuthModalProps {
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      alert('请输入有效的电子邮箱地址');
      return;
    }
    if (password.length < 6) {
      alert('密码长度至少为 6 位');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate Network Latency
    setTimeout(() => {
      if (mode === 'register') {
        const existing = db.getUser(email);
        if (existing) {
          alert('该邮箱已被注册，请直接登录');
          setMode('login');
          setIsLoading(false);
          return;
        }

        const newUser = {
          id: 'u_' + Math.random().toString(36).substr(2, 9),
          email: email,
          name: name || email.split('@')[0],
          password: password,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          balance: 2.00, // 新用户赠送一次排版
          isLifetime: false,
          isLoggedIn: true
        };
        db.saveUser(newUser);
        const { password: _, ...safeUser } = newUser;
        onLogin(safeUser);
      } else {
        const user = db.verifyPassword(email, password);
        if (user) {
          onLogin(user);
        } else {
          alert('邮箱或密码错误，请重试');
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-500">
      <div className="bg-white w-full max-w-[400px] rounded-[32px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-700">
        <div className="p-10">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-orange-500 rounded-[22px] shadow-xl shadow-orange-200 flex items-center justify-center text-white">
              <i className="fas fa-bolt text-3xl"></i>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              {mode === 'login' ? '牛人回归' : '加入牛人行列'}
            </h2>
            <p className="text-slate-400 text-sm mt-1 font-medium italic">
              {mode === 'login' ? '登录开启专业级 AI 排版体验' : '注册即送 1 次专业排版机会'}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-1.5 animate-in slide-in-from-top-2 duration-300">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">昵称 (可选)</label>
                <div className="relative">
                  <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs"></i>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="给自己起个牛气的名字"
                    className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-50 focus:border-orange-400 transition-all outline-none text-sm font-medium"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">电子邮箱</label>
              <div className="relative">
                <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs"></i>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-50 focus:border-orange-400 transition-all outline-none text-sm font-medium"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">访问密码</label>
              <div className="relative">
                <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-xs"></i>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入您的密码"
                  className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-50 focus:border-orange-400 transition-all outline-none text-sm font-medium"
                  required
                />
              </div>
            </div>
            
            <button 
              type="submit"
              disabled={isLoading || !email || !password}
              className={`w-full h-12 mt-4 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${isLoading || !email || !password ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-100 active:scale-95'}`}
            >
              {isLoading ? (
                <i className="fas fa-circle-notch fa-spin"></i>
              ) : (
                <>{mode === 'login' ? <i className="fas fa-rocket text-xs"></i> : <i className="fas fa-user-plus text-xs"></i>} {mode === 'login' ? '立即登录' : '立即注册'}</>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center pt-6 border-t border-slate-50">
            <p className="text-xs text-slate-400 font-medium">
              {mode === 'login' ? '没有账号？' : '已有账号？'}
              <button 
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="ml-2 text-orange-500 font-bold hover:underline"
              >
                {mode === 'login' ? '去注册' : '去登录'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
