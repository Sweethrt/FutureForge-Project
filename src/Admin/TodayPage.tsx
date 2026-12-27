import { visits } from "./adminData";


const todayPageText = {
  date: "▣  Friday 27 Nov 2026",
  booked: "▣ Booked",
  completed: "✓ Completed",
  cancelled: "ⓘ Cancelled",
  needsUpdate: "⚠ Needs update",
  updateMessage: "4 past appointments are still Booked. Mark them Completed or cancel them.",
  review: "Review",
  appointmentsHeading: "Today's appointments",
  seeAll: "See all",
  doctorAndSpecialty: "Dr Adaze Okafor · General Medicine",
  bookedStatus: "● Booked",
};

export function TodayPage() {
  return (
    <div className="text-lg hid">
      <p className="muted">{todayPageText.date}</p>
      <div className="stats">
        <div>
          <b>6</b>
          <small>{todayPageText.booked}</small>
        </div>
        <div>
          <b>0</b>
          <small>{todayPageText.completed}</small>
        </div>
        <div>
          <b>0</b>
          <small>{todayPageText.cancelled}</small>
        </div>
      </div>
      <section className="notice">
        <b>{todayPageText.needsUpdate}</b>
        <p>
          {todayPageText.updateMessage}
        </p>
        <button>{todayPageText.review}</button>
      </section>
      <h2 className=" font-bold text-2xl!">
        {todayPageText.appointmentsHeading} <a>{todayPageText.seeAll}</a>
      </h2>
      <section className="visit-list">
        {visits.map((v, i) => (
          <div className="visit" key={v}>
            <span className="avatar">
              {v
                .split(" ")
                .map((x) => x[0])
                .join("")}
            </span>
            <div>
              <b>{v}</b>
              <small>{todayPageText.doctorAndSpecialty}</small>
            </div>
            <div className="time">
              ◷ {8 + i}:00 AM<small>{todayPageText.bookedStatus}</small>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
