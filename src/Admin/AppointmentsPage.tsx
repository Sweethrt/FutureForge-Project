import { visits } from "./adminData";

export function AppointmentsPage() {
  return <>
    <div className="filters">Date&nbsp; mm/dd/yy&nbsp; Doctor&nbsp; All&nbsp; Status&nbsp; All</div>
    <div className="table appointments-table">
      <div className="row head"><span>Patient</span><span>Date</span><span>Time</span><span>Doctor</span><span>Reference</span><span>Status</span><span>Action</span></div>
      {[...visits, ...visits, ...visits].map((v, i) => <div className="row" key={i}><b>{v}</b><span data-label="Date">Fri 27 Nov 2026</span><span data-label="Time">{9 + i}:30 AM</span><span data-label="Doctor">Dr Tunde Bakare</span><span data-label="Reference">KLQ-{i}84652</span><span className="status" data-label="Status">● Booked</span><a data-label="Action">Open</a></div>)}
    </div>
  </>;
}
