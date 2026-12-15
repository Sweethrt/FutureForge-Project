import { doctors, visits } from "./adminData";

export function SchedulePage() {
  return <div className="schedule">
    <aside><h3>November 2026</h3><p>Mon Tue Wed Thu Fri Sat</p><h3>Doctors</h3>{doctors.map((doctor) => <p key={doctor[0]}>{doctor[0]}<small>{doctor[1]}</small></p>)}</aside>
    <div className="week">{["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"].map((day, i) => <div key={day}><b>{day}</b>{["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"].map((time, j) => <article key={time}>{time}<small>{visits[(i + j) % visits.length]}<br />Booked</small></article>)}</div>)}</div>
  </div>;
}
