import { useState } from "react";
import { Link } from "react-router-dom";
import { doctors } from "./adminData";

// EDITABLE ADMIN DOCTORS PAGE TEXT
const doctorsPageText = {
  columns: ["Doctor", "Specialty", "Hours", "Fee", "Edit", "Schedule"],
  editAction: "Edit",
  scheduleAction: "Weekly times",
};

export function DoctorsPage() {
  const [doctorList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admin-doctors") ?? "null") as string[][] | null ?? doctors;
    } catch {
      return doctors;
    }
  });

  return (
    <div className="table doctors-table">
      <div className="row head">
        {doctorsPageText.columns.map((column) => <span key={column}>{column}</span>)}
      </div>
      {doctorList.map((doctor) => (
        <div className="row" key={doctor[0]}>
          <b>{doctor[0]}</b>
          <span data-label={doctorsPageText.columns[1]}>{doctor[1]}</span>
          <span data-label={doctorsPageText.columns[2]}>{doctor[2]}</span>
          <span data-label={doctorsPageText.columns[3]}>{doctor[3]}</span>
          <Link to={`/admin/doctors/${encodeURIComponent(doctor[0])}/edit`} data-label={doctorsPageText.columns[4]}>{doctorsPageText.editAction}</Link>
          <Link to="/admin/schedule" data-label={doctorsPageText.columns[5]}>{doctorsPageText.scheduleAction}</Link>
        </div>
      ))}
    </div>
  );
}
