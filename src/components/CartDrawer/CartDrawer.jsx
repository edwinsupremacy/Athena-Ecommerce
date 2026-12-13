import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useFocusTrap } from "../../hooks/useFocusTrap";

const CartDrawer = () => {
  const { items, removeItem } = useCart();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const count = items.reduce((n, i) => n + i.quantity, 0);
  const previous = useRef(count);
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);

  useEffect(() => {                              // open when something is added
    if (count > previous.current && pathname !== "/cart" && pathname !== "/checkout") setOpen(true);
    previous.current = count;
  }, [count]);
  useEffect(() => setOpen(false), [pathname]);   // close on page change
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useFocusTrap(ref, open);                       // keyboard stays inside

  if (!open) return null;
  return (
    <>
      <div className="drawer-shade" onClick={() => setOpen(false)} />
      <aside className="drawer" ref={ref} role="dialog" aria-label="Your cart" tabIndex={-1}>
        <header><h2>Your cart</h2><button onClick={() => setOpen(false)} aria-label="Close"><X /></button></header>
        <ul>
          {items.map((i) => (
            <li key={`${i.id}-${i.size}`}>
              <img src={i.imageUrl} alt="" />
              <div><strong>{i.name}</strong><span>Size {i.size} × {i.quantity}</span></div>
              <button onClick={() => removeItem(i.id, i.size)} aria-label={`Remove ${i.name}`}><X size={16} /></button>
            </li>
          ))}
        </ul>
        <p className="drawer-total">Total: KSh {total.toLocaleString("en-KE")}</p>
        <Link to="/cart" className="drawer-link">View cart</Link>
        <Link to="/checkout" className="drawer-link solid">Checkout</Link>
      </aside>
    </>
  );
};

export default CartDrawer;