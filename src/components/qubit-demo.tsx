import { useEffect, useState } from "react";
import { measureQubit, qubitState } from "@/lib/qubit";

export function QubitDemo() {
  const [angle, setAngle] = useState(90);
  const [result, setResult] = useState<0 | 1 | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const { alpha, beta, probabilityZero } = qubitState(angle);
  const percent = Math.round(probabilityZero * 100);
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold">Try a qubit</h3>
        <span className="font-mono text-xs text-muted-foreground">interactive</span>
      </div>
      <p className="mt-5 text-center font-mono text-lg">
        <span className="text-primary">{alpha.toFixed(2)}</span>|0⟩ +{" "}
        <span className="text-accent">{beta.toFixed(2)}</span>|1⟩
      </p>
      <input
        aria-label="Adjust qubit state"
        className="mt-6 w-full accent-primary"
        type="range"
        min="0"
        max="180"
        value={angle}
        onChange={(e) => {
          setAngle(Number(e.target.value));
          setResult(null);
        }}
      />
      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-muted">
        <div className="bg-primary transition-all" style={{ width: `${probabilityZero * 100}%` }} />
        <div className="flex-1 bg-accent" />
      </div>
      <div className="mt-2 flex justify-between font-mono text-xs text-muted-foreground">
        <span>0 · {percent}%</span>
        <span>1 · {100 - percent}%</span>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button
          disabled={!ready}
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          onClick={() => setResult(measureQubit(angle, Math.random()))}
        >
          Measure
        </button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {result === null ? "Slide, then measure." : `Measured |${result}⟩`}
        </p>
      </div>
    </div>
  );
}
