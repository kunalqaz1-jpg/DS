import { useState } from 'react';

export function BiasVarianceLab() {
  const [complexity, setComplexity] = useState(5);

  // Normalized curve formulas across complexity c in [1..10]
  const calcBias2 = (c: number) => 0.85 * Math.pow(0.68, c - 1);
  const calcVar = (c: number) => 0.04 * Math.pow(1.42, c - 1);
  const calcTotal = (c: number) => calcBias2(c) + calcVar(c) + 0.12;

  const w = 480;
  const h = 190;
  const pad = { top: 18, right: 18, bottom: 28, left: 32 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const xOf = (c: number) => pad.left + ((c - 1) / 9) * plotW;
  const yOf = (val: number) => pad.top + (1 - Math.min(val, 1.3) / 1.3) * plotH;

  const makePath = (fn: (c: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 45; i++) {
      const c = 1 + (i / 45) * 9;
      pts.push(`${i === 0 ? 'M' : 'L'} ${xOf(c).toFixed(1)} ${yOf(fn(c)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const bias2 = calcBias2(complexity);
  const variance = calcVar(complexity);
  const total = calcTotal(complexity);

  const diagnosis =
    complexity <= 3
      ? { label: 'Underfitting (High Bias)', detail: 'Model is too simple. Both training and validation errors stay high.' }
      : complexity >= 8
        ? { label: 'Overfitting (High Variance)', detail: 'Model memorizes noise. Training error is tiny, test error spikes sharply.' }
        : { label: 'Balanced Sweet Spot', detail: 'Complexity matches the signal. Total expected test error is near its minimum.' };

  return (
    <div className="my-6 rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Interactive Lab: Bias–Variance Tradeoff Curve
          </h4>
          <p className="text-xs text-slate-500">
            Slide model complexity (e.g., polynomial degree or tree depth) to watch error decomposition shift.
          </p>
        </div>
        <span className="text-xs font-semibold text-[#0B57D0] tabular-nums">
          Complexity: {complexity} / 10
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-8">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto bg-[#F8FAFC] rounded-md border border-slate-200"
            role="img"
            aria-label="Bias squared, variance, and total test error curves"
          >
            {/* Axes */}
            <line x1={pad.left} y1={pad.top} x2={pad.left} y2={h - pad.bottom} stroke="#94A3B8" strokeWidth="1" />
            <line x1={pad.left} y1={h - pad.bottom} x2={w - pad.right} y2={h - pad.bottom} stroke="#94A3B8" strokeWidth="1" />
            <text x={w / 2} y={h - 8} textAnchor="middle" fontSize="10" fill="#475569">
              Model Complexity (Simple &rarr; Complex)
            </text>
            <text x="12" y={h / 2} textAnchor="middle" fontSize="10" fill="#475569" transform={`rotate(-90 12 ${h / 2})`}>
              Error
            </text>

            {/* Active marker line */}
            <line
              x1={xOf(complexity)}
              y1={pad.top}
              x2={xOf(complexity)}
              y2={h - pad.bottom}
              stroke="#0F172A"
              strokeDasharray="3 3"
              strokeWidth="1.2"
            />

            {/* Curves */}
            <path d={makePath(calcBias2)} fill="none" stroke="#0284C7" strokeWidth="2" />
            <path d={makePath(calcVar)} fill="none" stroke="#D97706" strokeWidth="2" />
            <path d={makePath(calcTotal)} fill="none" stroke="#0F172A" strokeWidth="2.4" />

            {/* Current dots */}
            <circle cx={xOf(complexity)} cy={yOf(bias2)} r="4" fill="#0284C7" />
            <circle cx={xOf(complexity)} cy={yOf(variance)} r="4" fill="#D97706" />
            <circle cx={xOf(complexity)} cy={yOf(total)} r="5" fill="#0F172A" />

            {/* Legend */}
            <g fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
              <line x1="330" y1="24" x2="346" y2="24" stroke="#0F172A" strokeWidth="2.2" />
              <text x="351" y="27" fill="#0F172A">Total Test Error</text>
              <line x1="330" y1="38" x2="346" y2="38" stroke="#0284C7" strokeWidth="2" />
              <text x="351" y="41" fill="#0284C7">Bias²</text>
              <line x1="330" y1="52" x2="346" y2="52" stroke="#D97706" strokeWidth="2" />
              <text x="351" y="55" fill="#D97706">Variance</text>
            </g>
          </svg>
        </div>

        <div className="md:col-span-4 space-y-4">
          <div>
            <label htmlFor="complexity-slider" className="block text-xs font-medium text-slate-700 mb-1.5">
              Model Complexity Level: <span className="font-mono tabular-nums">{complexity}</span>
            </label>
            <input
              id="complexity-slider"
              type="range"
              min={1}
              max={10}
              step={1}
              value={complexity}
              onChange={(e) => setComplexity(Number(e.target.value))}
              className="w-full accent-[#0B57D0] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>Simple</span>
              <span>Balanced</span>
              <span>Complex</span>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3">
            <p className="text-xs font-semibold text-slate-900 mb-1">{diagnosis.label}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{diagnosis.detail}</p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs tabular-nums">
            <div className="rounded border border-slate-200 py-1.5">
              <div className="text-[10px] text-slate-500">Bias²</div>
              <div className="font-semibold text-sky-700">{bias2.toFixed(2)}</div>
            </div>
            <div className="rounded border border-slate-200 py-1.5">
              <div className="text-[10px] text-slate-500">Var</div>
              <div className="font-semibold text-amber-700">{variance.toFixed(2)}</div>
            </div>
            <div className="rounded border border-slate-200 py-1.5">
              <div className="text-[10px] text-slate-500">Total</div>
              <div className="font-semibold text-slate-900">{total.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SigmoidThresholdLab() {
  const [zScore, setZScore] = useState(0.6);
  const [threshold, setThreshold] = useState(0.5);

  const prob = 1 / (1 + Math.exp(-zScore));
  const predicted = prob >= threshold ? 1 : 0;

  const w = 480;
  const h = 180;
  const pad = { top: 18, right: 18, bottom: 28, left: 36 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const xOf = (z: number) => pad.left + ((z + 6) / 12) * plotW;
  const yOf = (p: number) => pad.top + (1 - p) * plotH;

  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const z = -6 + (i / 60) * 12;
    const p = 1 / (1 + Math.exp(-z));
    pts.push(`${i === 0 ? 'M' : 'L'} ${xOf(z).toFixed(1)} ${yOf(p).toFixed(1)}`);
  }

  return (
    <div className="my-6 rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Interactive Lab: Sigmoid Probability &amp; Decision Threshold
          </h4>
          <p className="text-xs text-slate-500">
            Adjust linear score z and cutoff threshold to inspect how Logistic Regression converts odds to classes.
          </p>
        </div>
        <span className="text-xs font-semibold font-mono text-slate-900 tabular-nums">
          Prediction: {predicted === 1 ? 'Class 1 (Positive)' : 'Class 0 (Negative)'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="w-full h-auto bg-[#F8FAFC] rounded-md border border-slate-200"
            role="img"
            aria-label="Sigmoid probability curve with decision threshold line"
          >
            <line x1={pad.left} y1={pad.top} x2={pad.left} y2={h - pad.bottom} stroke="#94A3B8" strokeWidth="1" />
            <line x1={pad.left} y1={h - pad.bottom} x2={w - pad.right} y2={h - pad.bottom} stroke="#94A3B8" strokeWidth="1" />
            <line
              x1={pad.left}
              y1={yOf(threshold)}
              x2={w - pad.right}
              y2={yOf(threshold)}
              stroke="#DC2626"
              strokeDasharray="4 4"
              strokeWidth="1.4"
            />
            <text x={pad.left + 6} y={yOf(threshold) - 5} fontSize="9.5" fill="#DC2626">
              Threshold = {threshold.toFixed(2)}
            </text>
            <path d={pts.join(' ')} fill="none" stroke="#0B57D0" strokeWidth="2.4" />
            <circle cx={xOf(zScore)} cy={yOf(prob)} r="5.5" fill={predicted === 1 ? '#059669' : '#64748B'} stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={w / 2} y={h - 8} textAnchor="middle" fontSize="10" fill="#475569">
              Linear Score z = b0 + b1*x (-6 to +6)
            </text>
            <text x="14" y={h / 2} textAnchor="middle" fontSize="10" fill="#475569" transform={`rotate(-90 14 ${h / 2})`}>
              P(y = 1)
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-4">
          <div>
            <label htmlFor="z-slider" className="block text-xs font-medium text-slate-700 mb-1">
              Linear Score z: <span className="font-mono tabular-nums">{zScore.toFixed(1)}</span>
            </label>
            <input
              id="z-slider"
              type="range"
              min={-6}
              max={6}
              step={0.1}
              value={zScore}
              onChange={(e) => setZScore(Number(e.target.value))}
              className="w-full accent-[#0B57D0] cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="thr-slider" className="block text-xs font-medium text-slate-700 mb-1">
              Decision Threshold: <span className="font-mono tabular-nums">{threshold.toFixed(2)}</span>
            </label>
            <input
              id="thr-slider"
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer"
            />
          </div>
          <div className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-xs font-mono tabular-nums space-y-1">
            <div>p = 1 / (1 + e^(-{zScore.toFixed(1)})) = <strong>{(prob * 100).toFixed(1)}%</strong></div>
            <div>Odds = p / (1 - p) = <strong>{(prob / (1 - prob)).toFixed(2)} : 1</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConfusionMatrixLab() {
  const [tp, setTp] = useState(42);
  const [fp, setFp] = useState(8);
  const [fn, setFn] = useState(6);
  const [tn, setTn] = useState(94);

  const total = Math.max(tp + fp + fn + tn, 1);
  const acc = (tp + tn) / total;
  const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
  const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
  const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;

  return (
    <div className="my-6 rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900">
          Interactive Lab: Live Confusion Matrix Calculator
        </h4>
        <p className="text-xs text-slate-500">
          Edit TP, FP, FN, and TN counts to see why Accuracy hides errors on imbalanced classes while F1 catches them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-6 grid grid-cols-2 gap-3">
          {[
            { label: 'TN (Actual 0, Pred 0)', val: tn, set: setTn },
            { label: 'FP (Actual 0, Pred 1)', val: fp, set: setFp },
            { label: 'FN (Actual 1, Pred 0)', val: fn, set: setFn },
            { label: 'TP (Actual 1, Pred 1)', val: tp, set: setTp },
          ].map((cell) => (
            <label
              key={cell.label}
              className="rounded-md border border-slate-200 bg-[#F8FAFC] p-3 flex flex-col gap-1.5 text-xs text-slate-600"
            >
              <span>{cell.label}</span>
              <input
                type="number"
                min={0}
                max={9999}
                value={cell.val}
                onChange={(e) => cell.set(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-[#0B57D0]"
              />
            </label>
          ))}
        </div>

        <div className="md:col-span-6 grid grid-cols-2 gap-3 font-mono tabular-nums">
          <div className="rounded-md border border-slate-200 p-3">
            <div className="text-[11px] font-sans text-slate-500">Accuracy</div>
            <div className="text-xl font-semibold text-slate-900">{(acc * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-md border border-slate-200 p-3">
            <div className="text-[11px] font-sans text-slate-500">Precision</div>
            <div className="text-xl font-semibold text-[#0B57D0]">{(prec * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-md border border-slate-200 p-3">
            <div className="text-[11px] font-sans text-slate-500">Recall (TPR)</div>
            <div className="text-xl font-semibold text-emerald-700">{(rec * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-md border border-slate-200 p-3">
            <div className="text-[11px] font-sans text-slate-500">F1 Score</div>
            <div className="text-xl font-semibold text-slate-900">{(f1 * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
