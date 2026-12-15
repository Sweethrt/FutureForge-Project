import { doctors } from "./adminData";

export function DoctorsPage() {
  return (
    <div className="table doctors-table">
      <div className="row head">
        <span>Doctor</span>
        <span>Specialty</span>
        <span>Hours</span>
        <span>Fee</span>
        <span>Edit</span>
        <span>Schedule</span>
      </div>
      {doctors.map((doctor) => (
        <div className="row" key={doctor[0]}>
          <b>{doctor[0]}</b>
          <span data-label="Specialty">{doctor[1]}</span>
          <span data-label="Hours">{doctor[2]}</span>
          <span data-label="Fee">{doctor[3]}</span>
          <a data-label="Edit">Edit</a>
          <a data-label="Schedule">Weekly times</a>
        </div>
      ))}
    </div>
  );
}
