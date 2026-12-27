import { doctors, visits } from "./adminData";

// EDITABLE ADMIN SCHEDULE PAGE TEXT
const schedulePageText = {
  month: "November 2026",
  doctorHeading: "Doctors",
  days: ["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"],
  timeSlots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"],
  bookedStatus: "Booked",
};

export function SchedulePage() {
  return <div className="schedule">
    <aside><h3>{schedulePageText.month}</h3><p>{schedulePageText.days.map((day) => day.slice(0, 3)).join(" ")}</p><h3>{schedulePageText.doctorHeading}</h3>{doctors.map((doctor) => <p key={doctor[0]}>{doctor[0]}<small>{doctor[1]}</small></p>)}</aside>
    <div className="week">{schedulePageText.days.map((day, i) => <div key={day}><b>{day}</b>{schedulePageText.timeSlots.map((time, j) => <article key={time}>{time}<small>{visits[(i + j) % visits.length]}<br />{schedulePageText.bookedStatus}</small></article>)}</div>)}</div>
  </div>;
}
