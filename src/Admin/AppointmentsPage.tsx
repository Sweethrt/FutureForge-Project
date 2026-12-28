import { Link } from "react-router-dom";
import { getAllAdminAppointments } from "./adminData";

// EDITABLE ADMIN APPOINTMENTS PAGE TEXT
const adminAppointmentsText = {
  filters: "Date    mm/dd/yy    Doctor    All    Status    All",
  columns: ["Patient", "Date", "Time", "Doctor", "Reference", "Status", "Action"],
  bookedStatus: "● Booked",
  completedStatus: "✓ Completed",
  cancelledStatus: "● Cancelled",
  openAction: "Open",
};

function getStatus(reference: string) {
  try {
    const states = JSON.parse(localStorage.getItem("admin-appointment-states") ?? "{}") as Record<string, { status?: "Booked" | "Completed" | "Cancelled" }>;
    const status = states[reference]?.status ?? "Booked";
    return status === "Completed" ? adminAppointmentsText.completedStatus : status === "Cancelled" ? adminAppointmentsText.cancelledStatus : adminAppointmentsText.bookedStatus;
  } catch {
    return adminAppointmentsText.bookedStatus;
  }
}

export function AppointmentsPage() {
  return (
    <>
      <div className="filters">
        {adminAppointmentsText.filters}
      </div>
      <div className="table appointments-table">
        <div className="row head">
          {adminAppointmentsText.columns.map((column) => <span key={column}>{column}</span>)}
        </div>
        {getAllAdminAppointments().map((appointment) => (
          <Link className="row appointment-row-link" to={`/admin/appointments/${encodeURIComponent(appointment.reference)}`} key={appointment.reference} aria-label={`Open appointment for ${appointment.patient}`}>
            <b>{appointment.patient}</b>
            <span data-label={adminAppointmentsText.columns[1]}>{appointment.date}</span>
            <span data-label={adminAppointmentsText.columns[2]}>{appointment.time}</span>
            <span data-label={adminAppointmentsText.columns[3]}>{appointment.doctor}</span>
            <span data-label={adminAppointmentsText.columns[4]}>{appointment.reference}</span>
            <span className="status" data-label={adminAppointmentsText.columns[5]}>
              {getStatus(appointment.reference)}
            </span>
            <span className="row-open" data-label={adminAppointmentsText.columns[6]}>{adminAppointmentsText.openAction}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
