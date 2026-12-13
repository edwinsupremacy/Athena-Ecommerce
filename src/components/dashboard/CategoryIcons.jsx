const art = { viewBox: "0 0 96 96", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const gold = "#ffbe46";

export const MenIcon = () => (
  <svg {...art}>
    <path d="M10 62V40c6-3 12-3 17 0 3 8 11 11 20 10 8 8 18 10 29 12 8 1 11 5 11 10H10z" />
    <path d="M10 72h77v5H26v-3H16v3h-6z" />
    <path d="M37 50l5-7M45 51l5-7M53 54l4-6" stroke={gold} />
    <path d="M63 61c-3 4-3 8 0 11" />
    <path d="M67 66h.1M72 68h.1M77 69h.1M19 47h.1M19 54h.1M19 61h.1" stroke={gold} strokeWidth="3.4" />
    <path d="M70 18l2.5 7.5L80 28l-7.5 2.5L70 38l-2.5-7.5L60 28l7.5-2.5z" stroke={gold} />
  </svg>
);

export const WomenIcon = () => (
  <svg {...art}>
    <path d="M14 34c14 2 24 12 34 24 8 9 18 12 30 12 6 0 9 3 8 6H58c-9 0-14-6-20-13-4-5-8-7-13-6z" />
    <path d="M14 34c-4 7-2 15 4 20l7 3M18 54l-3 22h5l5-19" />
    <path d="M17 37c-3-9 7-14 16-8M28 27c2 4 2 9 0 14" stroke={gold} />
    <path d="M55 64c6 3 13 4 20 3" stroke={gold} />
    <path d="M66 20l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM84 46v8M80 50h8" stroke={gold} />
  </svg>
);

export const KidsIcon = () => (
  <svg {...art}>
    <path d="M26 66V28h20l3 17c9 8 17 8 27 11 8 2 11 6 11 10z" />
    <path d="M26 66h61v7c0 3-2 5-5 5H31c-3 0-5-2-5-5z" />
    <path d="M34 37l13 3M36 46l14 1" />
    <path d="M38 52l2.5 5 5.5.8-4 3.9 1 5.3-5-2.6-5 2.6 1-5.3-4-3.9 5.5-.8z" stroke={gold} />
    <path d="M6 44h12M10 55h9M5 66h13" stroke={gold} />
    <circle cx="70" cy="22" r="10" stroke={gold} />
    <path d="M70 32c-4 6 3 8-2 14" />
  </svg>
);