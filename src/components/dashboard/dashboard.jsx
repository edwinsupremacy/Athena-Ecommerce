import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardBody from "../DashboardBody/DashboardBody";
import Showcase from "../Showcase/Showcase";
import Cards from "../../shared/Cards/Cards";
import api from "../../api/client";
import { smoothScrollTo } from "../../utils/smoothScroll";
import "./dashboard.css";

// one titled row of products; shows nothing if the list is empty
const Row = ({ title, items }) => items?.length ? (
  <section className="row">
    <h2>{title}</h2>
    <div className="row-grid">{items.map((item) => <Cards key={item.id} item={item} />)}</div>
  </section>
) : null;

const Dashboard = ({ dashboardBodyRef }) => {
  const [params] = useSearchParams();                               // reads the address bar
  const browsing = params.get("category") || params.get("search");  // is the shopper filtering?
  const [rows, setRows] = useState({});                             // new arrivals and best sellers

  useEffect(() => {
    api.get("/api/store/highlights").then((r) => setRows(r.data)).catch(() => {});
  }, []);

  return (
    <div className="dashboard">
      {/* Shop now glides down to the products */}
      <Showcase onShop={() => smoothScrollTo(dashboardBodyRef.current)} />

      {!browsing && (
        <>
          <Row title="New arrivals" items={rows.newArrivals} />
          <Row title="Best sellers" items={rows.bestSellers} />
        </>
      )}

      <div ref={dashboardBodyRef}><DashboardBody /></div>
    </div>
  );
};

export default Dashboard;