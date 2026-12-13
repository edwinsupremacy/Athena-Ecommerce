import { Truck, ShieldCheck, ReceiptText, Smartphone } from "lucide-react";

const perks = [[Smartphone, "Pay with M-Pesa"], [ReceiptText, "Email receipt"], [ShieldCheck, "Verified payment"], [Truck, "Order tracking"]];

const Footer = () => (
  <footer className="site-footer">
    <ul>{perks.map(([Icon, text]) => <li key={text}><Icon size={24} />{text}</li>)}</ul>
    <p>© {new Date().getFullYear()} Athena, Nairobi</p>
  </footer>
);
export default Footer;