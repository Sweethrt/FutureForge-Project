import { visits } from "./adminData";

export function TodayPage() {
  return <>
    <p className="muted">▣ &nbsp; Friday 27 Nov 2026</p>
    <div className="stats"><div><b>6</b><small>▣ Booked</small></div><div><b>0</b><small>✓ Completed</small></div><div><b>0</b><small>ⓘ Cancelled</small></div></div>
    <section className="notice"><b>⚠ Needs update</b><p>4 past appointments are still Booked. Mark them Completed or cancel them.</p><button>Review</button></section>
    <h2>Today&apos;s appointments <a>See all</a></h2>
    <section className="visit-list">{visits.map((v, i) => <div className="visit" key={v}><span className="avatar">{v.split(" ").map((x) => x[0]).join("")}</span><div><b>{v}</b><small>Dr Adaze Okafor · General Medicine</small></div><div className="time">◷ {8 + i}:00 AM<small>● Booked</small></div></div>)}</section>
  </>;
}
