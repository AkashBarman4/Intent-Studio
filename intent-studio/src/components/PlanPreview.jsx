import { useMemo } from "react";
import { SOLVERS, scorePlan } from "../data/solvers";

function canUse(solver, chain){ return solver.supports.includes(chain); }

function makePlans(intent){
  if(!intent) return [];
  const isCross = intent.fromChain !== intent.toChain;
  const prefersPrivacy = intent.privacy !== "transparent";

  const candidates = [];

  // Plan A: Same-chain swap
  if(!isCross && intent.action === "swap"){
    const swap = SOLVERS.find(s=> s.type==="swap" && s.privacy === (prefersPrivacy ? (intent.privacy==="shielded"?"shielded":"private") : "transparent") && canUse(s, intent.fromChain))
        || SOLVERS.find(s=> s.type==="swap" && s.privacy==="transparent" && canUse(s, intent.fromChain));
    if(swap){
      const feeBps = swap.feeBps;
      const latencySec = swap.latencySec;
      const matchesPrivacy = swap.privacy === intent.privacy || (!prefersPrivacy && swap.privacy==="transparent");
      candidates.push({
        id: "plan-same-swap",
        label: "Same-chain swap",
        steps: [{ type:"swap", solver: swap.name, chain: intent.fromChain }],
        feeBps, latencySec, matchesPrivacy
      });
    }
  }

  // Plan B: Bridge then swap
  if(isCross && (intent.action === "swap" || intent.action==="transfer")){
    const bridge = SOLVERS.find(s=> s.type==="bridge" && canUse(s, intent.fromChain) && canUse(s, intent.toChain));
    const swapOnDest = SOLVERS.find(s=> s.type==="swap" && s.privacy==="transparent" && canUse(s, intent.toChain));
    const shielded = SOLVERS.find(s=> s.type==="swap" && s.privacy==="shielded" && canUse(s, intent.toChain));
    const privMatch = SOLVERS.find(s=> s.type==="match" && s.privacy==="private" && canUse(s, intent.toChain));

    if(bridge && swapOnDest){
      const privStep = intent.privacy==="shielded" ? shielded : intent.privacy==="private" ? privMatch : null;
      const steps = [{ type:"bridge", solver: bridge.name, chain: `${intent.fromChain}→${intent.toChain}` }];
      if(privStep) steps.push({ type: privStep.type, solver: privStep.name, chain: intent.toChain });
      else if(intent.action==="swap") steps.push({ type:"swap", solver: swapOnDest.name, chain: intent.toChain });

      const feeBps = bridge.feeBps + (privStep ? privStep.feeBps : (intent.action==="swap" ? swapOnDest.feeBps : 0));
      const latencySec = bridge.latencySec + (privStep ? privStep.latencySec : (intent.action==="swap" ? swapOnDest.latencySec : 0));
      const matchesPrivacy = !!privStep || intent.privacy==="transparent";
      candidates.push({
        id: "plan-bridge-swap",
        label: "Bridge then swap",
        steps, feeBps, latencySec, matchesPrivacy
      });
    }
  }

  // Plan C: Aggregated orchestration
  const agg = SOLVERS.find(s=> s.type==="orchestrator" && canUse(s, intent.fromChain));
  if(agg){
    const feeBps = agg.feeBps + (isCross ? 20 : 10);
    const latencySec = agg.latencySec + (isCross ? 60 : 10);
    const matchesPrivacy = intent.privacy==="transparent"; // basic aggregator pass-through
    candidates.push({
      id: "plan-agg",
      label: isCross ? "Aggregated cross-chain orchestration" : "Aggregated single-chain orchestration",
      steps: [{ type:"orchestrate", solver: agg.name, chain: isCross ? `${intent.fromChain}↔${intent.toChain}` : intent.fromChain }],
      feeBps, latencySec, matchesPrivacy
    });
  }

  // Score and filter by constraints
  const scored = candidates.map(c => ({
    ...c,
    score: scorePlan({ feeBps: c.feeBps, latencySec: c.latencySec, matchesPrivacy: c.matchesPrivacy, preference: intent.preference })
  }))
  .filter(c => c.feeBps <= intent.maxFeeBps)
  .sort((a,b)=> b.score - a.score)
  .slice(0,3);

  return scored;
}

export default function PlanPreview({ intent, onPick, onSave }){
  const plans = useMemo(()=> makePlans(intent), [intent]);

  if(!intent) return <div className="small">No intent yet—compose one above and generate.</div>;

  if(plans.length===0) return <div className="small">No feasible plan met the constraints; relax max fee or deadline and try again.</div>;

  return (
    <div className="grid">
      {plans.map(p=>(
        <div key={p.id} className="card plan">
          <div className="kv"><div className="k">Plan</div><div className="v">{p.label}</div></div>
          <div className="kv"><div className="k">Score</div><div className="v">{p.score}</div></div>
          <div className="kv"><div className="k">Fee</div><div className="v">{p.feeBps} bps</div></div>
          <div className="kv"><div className="k">Latency</div><div className="v">~{p.latencySec}s</div></div>
          <div className="kv"><div className="k">Privacy OK</div><div className="v">{p.matchesPrivacy ? "yes" : "no"}</div></div>
          <div className="hr"></div>
          {p.steps.map((s, i)=>(
            <div key={i} className="step">
              <strong>{s.type}</strong> via {s.solver} on {s.chain}
            </div>
          ))}
          <div className="actions">
            <button onClick={()=>onPick?.(p)}>Select</button>
            <button className="secondary" onClick={()=>{ navigator.clipboard.writeText(JSON.stringify({ intent, plan:p }, null, 2)); }}>Copy JSON</button>
            <button className="secondary" onClick={onSave}>Save to history</button>
          </div>
        </div>
      ))}
    </div>
  );
}
