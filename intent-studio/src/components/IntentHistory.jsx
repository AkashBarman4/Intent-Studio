export default function IntentHistory({ items, onDelete, onLoad }){
  if(items.length===0) return <div className="small">No saved items yet.</div>;

  return (
    <div className="grid">
      {items.map(it=>(
        <div key={it.id} className="card">
          <div className="kv"><div className="k">Action</div><div className="v">{it.intent.action}</div></div>
          <div className="kv"><div className="k">Route</div><div className="v">{it.intent.fromChain} → {it.intent.toChain}</div></div>
          <div className="kv"><div className="k">Assets</div><div className="v">{it.intent.fromAsset} → {it.intent.toAsset}</div></div>
          <div className="kv"><div className="k">Privacy</div><div className="v">{it.intent.privacy}</div></div>
          <div className="kv"><div className="k">Plan</div><div className="v">{it.plan?.label || "-"}</div></div>
          <div className="actions" style={{marginTop:8}}>
            <button onClick={()=>onLoad(it)}>Load</button>
            <button className="secondary" onClick={()=>onDelete(it.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
