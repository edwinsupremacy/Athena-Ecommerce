import { useEffect, useState } from "react";
import api from "../../api/client";
import { errorMessage } from "../../utils/errorMessage";

const STAGES = ["Received", "Packed", "OnTheWay", "Delivered"];
const LABELS = ["Paid", "Packed", "On the way", "Delivered"];

const TrackOrder = () => {
  const [form, setForm] = useState({ orderReference: "", phoneNumber: "" });
  const [query, setQuery] = useState(null);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;
    const load = () => api.post("/api/tracking", query)
      .then((r) => { setOrder(r.data); setError(""); })
      .catch((e) => setError(errorMessage(e, "Could not check that order.")));
    load();
    const timer = setInterval(load, 10000);     // screen updates by itself
    return () => clearInterval(timer);
  }, [query]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setOrder(null); setError(""); setQuery({ ...form }); };

  return (
    <main className="track">
      <h1>Track your order</h1>
      <form onSubmit={submit}>
        <input name="orderReference" placeholder="Order reference" value={form.orderReference} onChange={change} required />
        <input name="phoneNumber" type="tel" placeholder="Phone used at checkout" value={form.phoneNumber} onChange={change} required />
        <button>Track</button>
      </form>
      {error && <p className="checkout-error">{error}</p>}
      {order && (order.status !== "Paid"
        ? <p>Payment status: <strong>{order.status}</strong></p>
        : <>
            <ol className="timeline">
              {LABELS.map((label, i) => <li key={label} className={i <= STAGES.indexOf(order.stage) ? "done" : ""}>{label}</li>)}
            </ol>
            {order.items.map((l) => <p key={l.name + l.size}>{l.name}, size {l.size} × {l.quantity}</p>)}
          </>)}
    </main>
  );
};
export default TrackOrder;