
import React, { useState, useMemo } from 'react';
import { STORE_DATA } from './constants';
import { StoreInfo } from './types';

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');
  
  // Find matches based on source code (e.g., "吉", "0", "12")
  const currentResult = useMemo(() => {
    const trimmed = inputValue.trim();
    if (!trimmed) return null;
    return STORE_DATA.find(item => 
      item.source.toLowerCase() === trimmed.toLowerCase()
    ) || null;
  }, [inputValue]);

  // Suggested keywords (limited to 4 for better mobile fit)
  const suggestions = useMemo(() => {
    if (!inputValue) return STORE_DATA.slice(0, 4);
    return STORE_DATA.filter(item => 
      item.source.includes(inputValue) || 
      item.operator.includes(inputValue)
    ).slice(0, 4);
  }, [inputValue]);

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden text-slate-200 font-sans">
      {/* Header - Compact */}
      <header className="shrink-0 h-14 px-4 flex items-center justify-between border-b border-sky-900/30 glass z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-sky-500 flex items-center justify-center shadow-[0_0_10px_rgba(14,165,233,0.5)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h1 className="text-base font-bold tracking-tight text-white uppercase truncate">运营店铺查询系统 <span className="text-sky-400 font-light text-xs ml-1">v1.0.5</span></h1>
        </div>
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </div>
      </header>

      {/* Main Content - Flex Column on Mobile, Row on Desktop */}
      <main className="flex-1 flex flex-col md:flex-row p-3 md:p-6 gap-3 md:gap-6 overflow-hidden relative">
        
        {/* Input Section (Top on Mobile / Left on Desktop) */}
        <section className="shrink-0 md:w-1/3 lg:w-1/4 flex flex-col gap-2 z-10">
          <div className="glass p-4 rounded-xl glow-border relative overflow-hidden">
             <label className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mb-2 block">
                数据来源输入
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="输入代码 (如: 吉, 12...)"
                  className="w-full bg-slate-900/80 border border-sky-900/50 rounded-lg px-4 py-3 text-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all placeholder:text-slate-600"
                  autoComplete="off"
                />
              </div>
              
              {/* Quick Suggestions */}
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInputValue(item.source)}
                    className="px-2 py-1 rounded bg-sky-900/20 border border-sky-800/30 text-xs text-sky-300 hover:bg-sky-500 hover:text-white transition-all whitespace-nowrap"
                  >
                    {item.source}
                  </button>
                ))}
              </div>
          </div>
        </section>

        {/* Output Section (Bottom on Mobile / Right on Desktop) - Fills remaining space */}
        <section className="flex-1 min-h-0 flex flex-col rounded-xl relative">
          {currentResult ? (
            <div className="h-full overflow-y-auto rounded-xl border border-sky-500/20 bg-slate-900/40 p-1">
              <div className="h-full flex flex-col justify-center p-4 md:p-8 relative overflow-hidden rounded-lg">
                {/* Background Decor */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-transparent pointer-events-none"></div>
                
                <div className="relative space-y-6 md:space-y-8 max-w-lg mx-auto w-full">
                  {/* Operator & Platform */}
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] text-sky-500 uppercase font-bold tracking-widest mb-1">OPERATOR</p>
                      <p className="text-3xl font-bold text-white tracking-tight">{currentResult.operator}</p>
                    </div>
                    <div>
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-lg block text-center ${
                          currentResult.platform === '京东' 
                            ? 'bg-red-600 text-white shadow-red-900/20' 
                            : 'bg-orange-500 text-white shadow-orange-900/20'
                        }`}>
                          {currentResult.platform}
                        </span>
                        <p className="text-[10px] text-center mt-1 text-slate-500 uppercase tracking-wider">Platform</p>
                    </div>
                  </div>

                  {/* Store Name */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6">
                    <p className="text-[10px] text-sky-500 uppercase font-bold tracking-widest mb-2">STORE NAME</p>
                    <p className="text-xl md:text-2xl font-semibold text-sky-100 leading-snug">
                      {currentResult.storeName}
                    </p>
                  </div>

                  {/* Source ID */}
                   <div className="flex items-center gap-3 pt-2">
                      <div className="w-8 h-8 rounded-full bg-sky-900/40 flex items-center justify-center text-sky-400 text-sm font-bold border border-sky-800/50">
                        {currentResult.source}
                      </div>
                      <span className="text-xs text-slate-500 font-medium">来源匹配成功</span>
                   </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full rounded-xl border border-dashed border-sky-900/30 bg-slate-900/20 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 mb-3 rounded-full bg-slate-800/50 flex items-center justify-center border border-sky-900/20">
                  <svg className="w-6 h-6 text-sky-900" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <p className="text-xs text-slate-500">左侧输入代码，右侧显示结果</p>
            </div>
          )}
        </section>
      </main>

      {/* Footer Instructions - Fixed Bottom */}
      <footer className="shrink-0 py-3 px-4 glass border-t border-sky-900/30 flex items-center justify-between text-[10px] text-slate-500">
          <div className="flex gap-2 items-center">
             <span className="text-sky-500 font-bold">使用说明:</span>
             <span>输入对应文字/数字自动查询</span>
          </div>
          <div className="opacity-50">SYSTEM_READY</div>
      </footer>
    </div>
  );
};

export default App;
