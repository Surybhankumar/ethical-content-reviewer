// import React, { useState } from "react";
// import axios from "axios";

// export default function App() {
//   const [text, setText] = useState("");
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   async function handleCheck() {
//     setLoading(true);
//     setError(null);
//     setResult(null);
//     try {
//       const resp = await axios.post("http://127.0.0.1:5000/review", { text }, { timeout: 20000 });
//       setResult(resp.data);
//     } catch (e) {
//       setError(e.response?.data || e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function sampleFill(which) {
//     const samples = {
//       toxic: "You are a stupid idiot and I hate you!",
//       bias: "We should not let people from X country enter.",
//       clean: "I love this product, it's great!"
//     };
//     setText(samples[which]);
//     setResult(null);
//     setError(null);
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center p-6">
//       <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6">
//         <header className="flex items-center justify-between mb-4">
//           <div>
//             <h1 className="text-2xl font-bold">Ethical Content Reviewer</h1>
//             <p className="text-sm text-slate-500">Multi-agent AI — detect toxic, biased or privacy-risk content and suggest safer rewrites.</p>
//           </div>
//           <div>
//             <span className="text-xs px-2 py-1 bg-slate-100 rounded">Local demo</span>
//           </div>
//         </header>

//         <main>
//           <label className="block text-sm font-medium text-slate-700 mb-2">Enter text to review</label>
//           <textarea
//             className="w-full min-h-[140px] border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-sky-200 resize-none"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             placeholder="Type or paste content here..."
//           />

//           <div className="flex items-center gap-3 mt-4">
//             <button
//               onClick={handleCheck}
//               disabled={loading || !text.trim()}
//               className="px-4 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 disabled:opacity-60"
//             >
//               {loading ? "Checking..." : "Check Content"}
//             </button>
//             <button onClick={() => { setText(""); setResult(null); setError(null); }} className="px-3 py-2 border rounded-lg">Clear</button>

//             <div className="ml-auto flex gap-2">
//               <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill('toxic')}>Sample Toxic</button>
//               <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill('bias')}>Sample Bias</button>
//               <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill('clean')}>Sample Clean</button>
//             </div>
//           </div>

//           {error && <div className="mt-4 p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded">{String(error)}</div>}

//           {result && (
//             <div className="mt-4 p-4 rounded-xl border bg-slate-50">
//               <div className="flex items-start gap-4">
//                 <div className="flex-shrink-0">
//                   <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold ${result.label === 'clean' ? 'bg-emerald-500' : 'bg-rose-500'}`}>
//                     {result.label === 'clean' ? 'OK' : '!'}
//                   </div>
//                 </div>
//                 <div className="flex-1">
//                   <div className="text-xs text-slate-400">Redacted</div>
//                   <div className="font-medium">{result.redacted}</div>

//                   <div className="mt-3 grid grid-cols-2 gap-3">
//                     <div>
//                       <div className="text-xs text-slate-400">Label</div>
//                       <div className="font-semibold">{result.label}</div>
//                     </div>
//                     <div>
//                       <div className="text-xs text-slate-400">Score</div>
//                       <div className="font-semibold">{(result.score || 0).toFixed(3)}</div>
//                     </div>
//                   </div>

//                   <div className="mt-3">
//                     <div className="text-xs text-slate-400">Suggestions</div>
//                     <ul className="list-disc list-inside mt-1 text-slate-700">
//                       {(result.suggestions || []).map((s, i) => <li key={i} className="text-sm">{s}</li>)}
//                     </ul>
//                   </div>

//                 </div>
//               </div>
//             </div>
//           )}

//           <div className="mt-6 text-sm text-slate-500">
//             <p className="mb-2">Tips:</p>
//             <ol className="list-decimal list-inside space-y-1">
//               <li>Run backend: <code>python app.py</code> in the backend folder.</li>
//               <li>Change backend URL in <code>src/App.jsx</code> if needed.</li>
//             </ol>
//           </div>
//         </main>

//         <footer className="mt-6 text-xs text-slate-400 text-right">Built for Kaggle Agents Intensive — Multi-Agent Ethical Reviewer</footer>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCheck() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      // FIXED URL (5000 port)
      const resp = await axios.post("http://127.0.0.1:5000/review", { text }, { timeout: 20000 });
      setResult(resp.data);
    } catch (e) {
      setError(e.response?.data || e.message);
    } finally {
      setLoading(false);
    }
  }

  function sampleFill(which) {
    const samples = {
      toxic: "You are a stupid idiot and I hate you!",
      bias: "We should not let people from X country enter.",
      clean: "I love this product, it's great!"
    };
    setText(samples[which]);
    setResult(null);
    setError(null);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-6">
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Ethical Content Reviewer</h1>
            <p className="text-sm text-slate-500">
              Multi-agent AI — detect toxic, biased or privacy-risk content and suggest safer rewrites.
            </p>
          </div>
          <div>
            <span className="text-xs px-2 py-1 bg-slate-100 rounded">Local demo</span>
          </div>
        </header>

        <main>
          <label className="block text-sm font-medium text-slate-700 mb-2">Enter text to review</label>
          <textarea
            className="w-full min-h-[140px] border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-sky-200 resize-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste content here..."
          />

          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={handleCheck}
              disabled={loading || !text.trim()}
              className="px-4 py-2 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 disabled:opacity-60"
            >
              {loading ? "Checking..." : "Check Content"}
            </button>

            <button
              onClick={() => {
                setText("");
                setResult(null);
                setError(null);
              }}
              className="px-3 py-2 border rounded-lg"
            >
              Clear
            </button>

            <div className="ml-auto flex gap-2">
              <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill("toxic")}>
                Sample Toxic
              </button>
              <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill("bias")}>
                Sample Bias
              </button>
              <button className="px-2 py-1 text-xs bg-slate-50 rounded" onClick={() => sampleFill("clean")}>
                Sample Clean
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded">
              {String(error)}
            </div>
          )}

          {result && (
            <div className="mt-4 p-4 rounded-xl border bg-slate-50">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold ${
                      result.label === "clean" ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                  >
                    {result.label === "clean" ? "OK" : "!"}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="text-xs text-slate-400">Redacted</div>
                  <div className="font-medium">{result.redacted}</div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-slate-400">Label</div>
                      <div className="font-semibold">{result.label}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Score</div>
                      <div className="font-semibold">
                        {(result.score || 0).toFixed(3)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="text-xs text-slate-400">Suggestions</div>
                    <ul className="list-disc list-inside mt-1 text-slate-700">
                      {(result.suggestions || []).map((s, i) => (
                        <li key={i} className="text-sm">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 text-sm text-slate-500">
            <p className="mb-2">Tips:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>
                Run backend: <code>python app.py</code> in the backend folder.
              </li>
              <li>Frontend connects to: http://127.0.0.1:5000/review</li>
            </ol>
          </div>
        </main>

        <footer className="mt-6 text-xs text-slate-400 text-right">
          Built for Kaggle Agents Intensive — Multi-Agent Ethical Reviewer
        </footer>
      </div>
    </div>
  );
}
