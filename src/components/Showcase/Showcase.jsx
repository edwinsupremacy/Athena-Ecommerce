import { lazy, Suspense } from "react";
import "./Showcase.css";

const ShoeScene = lazy(() => import("./ShoeScene"));   // 3D code downloads separately

const Showcase = ({ onShop }) => (                     // onShop comes from the dashboard
  <section className="showcase">
    <div className="showcase-text">
      <h1>Step into Athena</h1>
      <p>Shoes for every journey. Pay with M-Pesa.</p>
      <button type="button" onClick={onShop}>Shop now</button>
    </div>

    <div className="showcase-stage">
      <Suspense fallback={<p>Loading 3D...</p>}><ShoeScene /></Suspense>
    </div>

    {/* small caption in the bottom corner, away from the shoe */}
    <p className="showcase-note">
      See it from every side. Drag the shoe to spin it. 3D demo model © 2021 Shopify,{" "}
      <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
    </p>
  </section>
);

export default Showcase;