import { useState } from "react";
import "./index.css";

export default function App() {
  return (
    <div>
      <TipCalculataor />
    </div>
  );
}

function TipCalculataor() {
  const [bill, setBill] = useState(0);
  const [percentage, setPercentange] = useState(0);
  const [percentage2, setPercentange2] = useState(0);

  const tip = bill * ((percentage + percentage2) / 2 / 100);

  function handleReset() {
    setBill(0);
    setPercentange(0);
    setPercentange2(0);
  }

  return (
    <div>
      <BillInput bill={bill} onSetBill={setBill}>
        How much was the bill?
      </BillInput>
      <SelectPercentange per={percentage} onSetPer={setPercentange}>
        How did you like the service?
      </SelectPercentange>
      <SelectPercentange per={percentage2} onSetPer={setPercentange2}>
        How did your friend like the service?
      </SelectPercentange>
      <Output tip={tip} bill={bill} />
      <Reset onReset={handleReset} />
    </div>
  );
}

function BillInput({ bill, onSetBill }) {
  return (
    <div>
      <input
        type="text"
        value={bill}
        placeholder="Bill Value"
        onChange={(e) => onSetBill(Number(e.target.value))}
      />
    </div>
  );
}

function SelectPercentange({ per, onSetPer, children }) {
  return (
    <div>
      <label>{children}</label>
      <select value={per} onChange={(e) => onSetPer(Number(e.target.value))}>
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}

function Output({ tip, bill }) {
  return (
    <div>
      <h2>
        You pay ${bill + tip} (${bill} + ${tip} tip)
      </h2>
    </div>
  );
}

function Reset({ onReset }) {
  return <button onClick={onReset}>Reset</button>;
}
