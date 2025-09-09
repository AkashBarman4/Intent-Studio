import { useState } from "react";
import { CHAINS } from "../data/solvers";

const actions = ["swap", "transfer", "nft-trade"];
const privacies = ["transparent", "shielded", "private"];

function InfoButton({ tip }) {
  const [show, setShow] = useState(false);
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", marginRight: 6 }}>
      <button
        type="button"
        aria-label="Info"
        title="More info"
        style={{
          background: "#56ffbd",
          border: "none",
          borderRadius: "50%",
          cursor: "pointer",
          color: "black",
          fontSize: 14,
          fontWeight: "bold",
          width: 18,
          height: 18,
          lineHeight: "18px",
          textAlign: "center",
          padding: 0,
          userSelect: "none",
          display: "inline-block",
          transition: "background-color 0.2s ease"
        }}
        onClick={() => setShow(s => !s)}
        onBlur={() => setTimeout(() => setShow(false), 150)}
      >
        i
      </button>
      {show && (
        <div
          style={{
            position: "fixed",
            zIndex: 1000,
            top: "calc(100% + 6px)",
            left: 0,
            background: "#0f141d",
            color: "#56ffbd",
            border: "1px solid #56ffbd",
            borderRadius: 8,
            padding: 8,
            fontSize: 12,
            maxWidth: 260,
            boxShadow: "0 4px 12px rgba(86,255,189,.4)",
            whiteSpace: "normal",
            pointerEvents: "auto"
          }}
          onMouseDown={e => e.preventDefault()}
        >
          {tip}
        </div>
      )}
    </span>
  );
}

export default function IntentForm({ onGenerate }) {
  const [f, setF] = useState({
    action: "swap",
    fromChain: "Ethereum",
    toChain: "Ethereum",
    fromAsset: "USDC",
    toAsset: "ETH",
    amountIn: 100,
    minOut: "",
    slippageBps: 50,
    maxFeeBps: 80,
    deadlineMin: 15,
    privacy: "transparent",
    preference: "balanced",
    notes: ""
  });

  function submit(e) {
    e.preventDefault();
    onGenerate({
      ...f,
      crossChain: f.fromChain !== f.toChain
    });
  }

  const inputStyle = { width: "100%", height: 42, fontSize: 15, paddingLeft: 10, paddingRight: 28 }; // room for arrow [1][2]
  const labelStyle = { fontSize: 12, marginBottom: 4, display: "block", fontWeight: 600 };

  // Field with no shrink so selects keep width [6][12]
  function Field({ label, tip, children, minWidth = 170 }) {
    return (
      <div
        style={{
          flex: "0 0 auto",
          minWidth,                // ensures full label visibility
          flexShrink: 0,           // prevents collapse in row
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginRight: 8
        }}
      >
        <InfoButton tip={tip} />
        <div style={{ flex: 1 }}>
          {label && <label style={labelStyle}>{label}</label>}
          {children}
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={{ marginBottom: 10, fontSize: 13, color: "#8292a6" }}>
        Describe the desired outcome; solvers and routes are planned locally.
      </div>

      <form onSubmit={submit} noValidate style={{ maxHeight: 480, overflowY: "auto" }}>
        <div
          className="card"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "nowrap",
            overflowX: "auto",
            padding: "12px 16px",
            scrollbarWidth: "thin",
            maxHeight: 60,
            position: "relative"
          }}
        >
          <Field label={null} tip="Choose the desired action, e.g., swap, transfer, or NFT trade." minWidth={180}>
            <select
              aria-label="Action"
              value={f.action}
              onChange={e => setF({ ...f, action: e.target.value })}
              style={{ ...inputStyle, width: "100%" }}
            >
              {actions.map(a => <option key={a}>{a}</option>)}
            </select>
          </Field>

          <Field label={null} tip="Chain where you start the transaction." minWidth={190}>
            <select
              aria-label="From chain"
              value={f.fromChain}
              onChange={e => setF({ ...f, fromChain: e.target.value })}
              style={{ ...inputStyle, width: "100%" }}
            >
              {CHAINS.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>

          <Field label={null} tip="Chain where you want the outcome." minWidth={190}>
            <select
              aria-label="To chain"
              value={f.toChain}
              onChange={e => setF({ ...f, toChain: e.target.value })}
              style={{ ...inputStyle, width: "100%" }}
            >
              {CHAINS.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>

          <Field label={null} tip="Maximum price slippage in basis points allowed for the transaction." minWidth={140}>
            <input
              aria-label="Slippage (bps)"
              type="number"
              min="0"
              value={f.slippageBps}
              onChange={e => setF({ ...f, slippageBps: Number(e.target.value) })}
              placeholder="Slippage"
              style={{ ...inputStyle, width: "100%" }}
            />
          </Field>

          <Field label={null} tip="Choose transaction privacy level: transparent, shielded, or private." minWidth={190}>
            <select
              aria-label="Privacy"
              value={f.privacy}
              onChange={e => setF({ ...f, privacy: e.target.value })}
              style={{ ...inputStyle, width: "100%" }}
            >
              {privacies.map(p => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>

        {/* Other fields below */}
        <div className="card" style={{ marginTop: 8, padding: 12 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 160px" }}>
              <label style={labelStyle}>From asset</label>
              <input
                value={f.fromAsset}
                onChange={e => setF({ ...f, fromAsset: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <label style={labelStyle}>To asset</label>
              <input
                value={f.toAsset}
                onChange={e => setF({ ...f, toAsset: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            <div style={{ flex: "1 1 160px" }}>
              <label style={labelStyle}>Amount in</label>
              <input
                type="number"
                min="0"
                value={f.amountIn}
                onChange={e => setF({ ...f, amountIn: Number(e.target.value) })}
                style={inputStyle}
              />
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <label style={labelStyle}>Min out (optional)</label>
              <input
                value={f.minOut}
                onChange={e => setF({ ...f, minOut: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: 8, padding: 12 }}>
          <label style={labelStyle}>Max fee (bps)</label>
          <input
            type="number"
            min="0"
            value={f.maxFeeBps}
            onChange={e => setF({ ...f, maxFeeBps: Number(e.target.value) })}
            style={inputStyle}
          />
          <label style={{ ...labelStyle, marginTop: 8 }}>Deadline (minutes)</label>
          <input
            type="number"
            min="1"
            value={f.deadlineMin}
            onChange={e => setF({ ...f, deadlineMin: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>

        <div className="card" style={{ marginTop: 8, padding: 12 }}>
          <label style={labelStyle}>Preference</label>
          <select
            value={f.preference}
            onChange={e => setF({ ...f, preference: e.target.value })}
            style={{ ...inputStyle, width: "100%" }} // same paddingRight for arrow [1]
          >
            <option>fast</option>
            <option>balanced</option>
            <option>cheap</option>
          </select>
          <label style={{ ...labelStyle, marginTop: 8 }}>Notes</label>
          <textarea
            value={f.notes}
            onChange={e => setF({ ...f, notes: e.target.value })}
            placeholder="Any constraints or UX notes"
            style={{ width: "100%", fontSize: 13, padding: 6, minHeight: 72, borderRadius: 6 }}
          />
          <div className="actions" style={{ marginTop: 8 }}>
            <button style={{ padding: "8px 14px", fontWeight: "600" }}>Generate plan</button>
            <button
              type="reset"
              className="secondary"
              onClick={() =>
                setF({
                  action: "swap",
                  fromChain: "Ethereum",
                  toChain: "Ethereum",
                  fromAsset: "USDC",
                  toAsset: "ETH",
                  amountIn: 100,
                  minOut: "",
                  slippageBps: 50,
                  maxFeeBps: 80,
                  deadlineMin: 15,
                  privacy: "transparent",
                  preference: "balanced",
                  notes: ""
                })
              }
              style={{ padding: "8px 14px", fontWeight: "600" }}
            >
              Reset
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
