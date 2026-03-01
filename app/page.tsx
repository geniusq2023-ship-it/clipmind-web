"use client";
import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleExtract = async () => {
    setLoading(true);
    try {
      // 1. 调用你的 Cloudflare Worker
      const res = await fetch('https://muddy-fog-2f48.geniusq2023.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url }),
      });
      const json = await res.json();
      
      if (json.success) {
        setResult(json.data);
        // 2. TODO: 异步发送给国内服务器进行 AI 深度处理
      }
    } catch (e) {
      alert("Extraction failed, please check your network.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-white flex flex-col items-center justify-center p-4">
      {/* 使用之前给你的 HeroSection 代码，或者直接写逻辑 */}
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
        ClipMind AI
      </h1>
      
      <div className="w-full max-w-2xl space-y-4">
        <div className="flex gap-2 p-2 bg-zinc-900 rounded-xl border border-zinc-800">
          <input 
            className="flex-1 bg-transparent px-4 outline-none"
            placeholder="Paste YouTube link..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button 
            onClick={handleExtract}
            disabled={loading}
            className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-500 transition-all disabled:opacity-50"
          >
            {loading ? "Extracting..." : "Extract"}
          </button>
        </div>

        {result && (
          <div className="mt-8 p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl animate-in fade-in slide-in-from-bottom-4">
            <img src={result.thumbnail} className="w-full rounded-lg mb-4" />
            <h3 className="text-xl font-bold">{result.title}</h3>
            <p className="text-zinc-500">Author: {result.author}</p>
            <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 text-sm">
              ✨ AI is analyzing this video. Deep insights will be ready in seconds.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}