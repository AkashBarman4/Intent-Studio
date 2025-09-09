import { useEffect, useState } from "react";
import IntentForm from "./components/IntentForm.jsx";
import PlanPreview from "./components/PlanPreview.jsx";
import IntentHistory from "./components/IntentHistory.jsx";

const HISTORY_KEY = "intent-studio-history-v1";

export default function App() {
  const [intent, setIntent] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const h = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      if (Array.isArray(h)) setHistory(h);
    } catch {
      console.log("error")
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  function onGenerate(nextIntent) {
    setIntent(nextIntent);
    setSelectedPlan(null);
  }

  function saveToHistory() {
  if (!intent || !selectedPlan) return;
  const item = { id: crypto.randomUUID(), createdAt: Date.now(), intent, plan: selectedPlan };
  setHistory(h => [item, ...h].slice(0, 50));
}


  function removeHistory(id) {
    setHistory((h) => h.filter((x) => x.id !== id));
  }

  return (
    <div className="app">
      <div className="header">
        <span className="badge">INTENT</span>
        <h1>IntentStudio &mdash; Plan and simulate intent completion</h1>
      </div>

      <div className="panel">
        <h2>Compose intent</h2>
        <IntentForm onGenerate={onGenerate} />
      </div>

      <div className="panel">
        <h2>Plan preview</h2>
        <PlanPreview
  intent={intent}
  onPick={(p) => setSelectedPlan(p)}
  onSave={saveToHistory}  // pass without () here
/>

      </div>

      <div className="panel">
        <h2>History</h2>
        <IntentHistory
          items={history}
          onDelete={removeHistory}
          onLoad={(it) => {
            setIntent(it.intent);
            setSelectedPlan(it.plan);
          }}
        />
      </div>
    </div>
  );
}
