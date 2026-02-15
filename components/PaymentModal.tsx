
import React, { useState } from 'react';

interface PaymentModalProps {
  balance: number;
  isLifetime: boolean;
  onConfirm: () => void;
  onClose: () => void;
  onRecharge: (amount: number) => void;
  onBuyLifetime: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ balance, isLifetime, onConfirm, onClose, onRecharge, onBuyLifetime }) => {
  const [step, setStep] = useState<'pay' | 'recharge'>('pay');
  const cost = 2.00;
  const lifetimeCost = 5.99;

  if (step === 'recharge') {
    return (
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
        <div className="bg-white w-full max-w-[400px] rounded-[32px] shadow-2xl overflow-hidden p-8 animate-in zoom-in-95 duration-500">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-slate-800 tracking-tight">会员中心</h3>
            <button onClick={() => setStep('pay')} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times"></i></button>
          </div>
          
          <div className="space-y-4">
            {/* Lifetime Option */}
            <button 
              onClick={onBuyLifetime}
              className="w-full p-6 rounded-3xl border-2 border-orange-500 bg-orange-50 text-left transition-all hover:scale-[1.02] active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-tighter">最牛推荐</div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-orange-600 font-black text-lg">终身无限牛会员</span>
                <span className="text-2xl font-black text-orange-600 italic">¥{lifetimeCost}</span>
              </div>
              <p className="text-[11px] text-orange-700/70 font-bold mb-3">永久无限次排版 + 优先AI解析 + 脚本导出</p>
              <div className="flex items-center gap-2">
                <div className="px-2 py-0.5 bg-orange-200 rounded text-[9px] font-black text-orange-700">仅需 3 次排版钱</div>
              </div>
            </button>

            <div className="flex items-center gap-4 py-2">
                <div className="h-px bg-slate-100 flex-1"></div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">或者普通充值</span>
                <div className="h-px bg-slate-100 flex-1"></div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {[10, 20].map(amt => (
                <button 
                  key={amt}
                  onClick={() => onRecharge(amt)}
                  className="py-4 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-all flex flex-col items-center justify-center text-slate-600"
                >
                  <span className="text-lg font-black">¥{amt}</span>
                  <span className="text-[10px] font-bold opacity-60">{amt/2} 次排版</span>
                </button>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-center text-slate-400 mt-6 font-medium">支持 微信/支付宝 极速支付</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-[340px] rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
        <div className="p-8">
          <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-orange-500 ring-1 ring-orange-100 mx-auto">
            <i className="fas fa-wallet text-xl"></i>
          </div>
          
          <div className="text-center mb-8">
            <h3 className="text-xl font-black text-slate-800 tracking-tight">支付确认</h3>
            <p className="text-slate-400 text-xs mt-1 font-medium italic">每一份论文都值得被温柔对待</p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 space-y-3 border border-slate-100">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">服务项目</span>
              <span className="text-xs font-bold text-slate-800 tracking-tight">单次格式自动化排版</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">应付金额</span>
              <span className="text-lg font-black text-orange-600">{isLifetime ? '¥0.00 (终身会员)' : `¥${cost.toFixed(2)}`}</span>
            </div>
            {!isLifetime && (
              <>
                <div className="h-px bg-slate-200/50"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">当前余额</span>
                  <span className={`text-xs font-bold ${balance < cost ? 'text-red-500' : 'text-slate-600'}`}>¥{balance.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>

          <div className="mt-8 space-y-3">
            {(isLifetime || balance >= cost) ? (
              <button 
                onClick={onConfirm}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-sm shadow-xl shadow-slate-200 hover:bg-black transition-all active:scale-95"
              >
                确认支付并开始排版
              </button>
            ) : (
              <button 
                onClick={() => setStep('recharge')}
                className="w-full py-4 bg-orange-500 text-white rounded-2xl font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all active:scale-95"
              >
                去充值 或 购买终身会员
              </button>
            )}
            <button 
              onClick={onClose}
              className="w-full py-2 text-slate-400 text-[11px] font-bold hover:text-slate-600 transition-colors uppercase tracking-widest"
            >
              取消操作
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
