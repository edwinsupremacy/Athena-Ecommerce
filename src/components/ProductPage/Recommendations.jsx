import { useEffect, useState } from "react";
import Cards from "../../shared/Cards/Cards";
import { getItem, getItems } from "../../api/catalog";

const KEY = "athena-viewed";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; } };

const Recommendations = ({ item }) => {
  const [similar, setSimilar] = useState([]);
  const [viewed, setViewed] = useState([]);

  useEffect(() => {
    const earlier = read().filter((id) => id !== item.id);
    try { localStorage.setItem(KEY, JSON.stringify([item.id, ...earlier].slice(0, 5))); } catch { /* storage blocked */ }
    getItems({ category: item.category })
      .then((all) => setSimilar(all.filter((p) => p.id !== item.id).slice(0, 4)))
      .catch(() => {});
    Promise.allSettled(earlier.slice(0, 4).map(getItem))   // a deleted product is just skipped
      .then((res) => setViewed(res.filter((r) => r.status === "fulfilled").map((r) => r.value)));
  }, [item.id]);

  return [["You may also like", similar], ["Recently viewed", viewed]].map(([title, list]) =>
    list.length > 0 && (
      <section className="row" key={title}>
        <h2>{title}</h2>
        <div className="row-grid">{list.map((p) => <Cards key={p.id} item={p} />)}</div>
      </section>
    ));
};
export default Recommendations;