
function App() {
  return (
    <div className="h-screen w-screen flex items-center justify-center font-sans select-none">
      {/* メインパネル */}
      <div className="relative w-[800px] h-[500px] bg-slate-950/80 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-8 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(0,150,255,0.2)]">

        {/* ウェハ回転アニメーション */}
        <div className="relative mb-8">
          {/* 外側のハイテクな光るリング */}
          <div className="absolute inset-0 w-48 h-48 -m-4 border-2 border-dashed border-blue-400/30 rounded-full animate-spin-slow shadow-[0_0_20px_rgba(0,150,255,0.2)]"></div>

          {/* ウェハ本体（CSSで再現） */}
          <div className="w-40 h-40 rounded-full overflow-hidden bg-gradient-to-tr from-gray-400 via-gray-200 to-gray-400 animate-[spin_15s_linear_infinite] shadow-inner relative border border-white/20">
             {/* ウェハの回路パターン風ライン */}
            <div className="absolute inset-0 opacity-30 bg-[grid_8px_8px] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-blue-500/50 transform -translate-y-1/2"></div>
            <div className="absolute top-0 left-1/2 w-[1px] h-full bg-blue-500/50 transform -translate-x-1/2"></div>
          </div>
        </div>

        <h1 className="text-white text-3xl font-light tracking-[0.3em] mb-2">AUTOMATED TEST SUITE</h1>
        <div className="text-blue-400 text-xs tracking-widest mb-10 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">SYSTEM READY</div>

        {/* ボタン */}
        <div className="flex gap-4">
          {['RUN ALL TESTS', 'CONFIGURE', 'VIEW REPORTS'].map((text) => (
            <button key={text} className="px-6 py-2 bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/50 rounded-lg text-xs text-white transition-all">
              {text}
            </button>
          ))}
        </div>

        {/* 右下のロゴエリア（画像があればimgタグに） */}
        <div className="absolute bottom-8 right-10 text-right opacity-60">
          <div className="text-[10px] text-blue-300 tracking-[0.2em] mb-1 italic">Version 1.0.4 - "No More Overtime"</div>
          <div className="text-xl font-bold text-white tracking-tighter">test</div>
        </div>
      </div>
    </div>
  )
}

export default App
