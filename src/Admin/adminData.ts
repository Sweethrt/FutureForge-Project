// EDITABLE ADMIN DEMO DATA
// Change these arrays to update the sample patient visits and doctors shown in the clinic admin pages.
export const visits = [
  "Bisi Alade",
  "Fatima Sani",
  "Chiamaka Eze",
  "Sola Bankole",
  "Nneka Ibe",
  "Ikenna Obi",
];

export const doctors = [
  ["Dr Adaze Okafor", "General Medicine", "Mon, Wed, Fri, Sat, 9:00 AM to 1:00 PM", "₦10,000"],
  ["Dr Tunde Bakare", "Paediatric", "Tue, Thu, 10:00 AM to 3:00 PM", "₦12,000"],
];

export type AdminAppointment = {
  patient: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  doctor: string;
  specialty: string;
  reference: string;
  reason: string;
};

export type SubmittedBooking = AdminAppointment & {
  clinic: string;
  fee: string;
  payerName?: string;
  paymentStatus?: string;
  receiptName?: string;
  receiptType?: string;
  receiptData?: string;
};

export function getSubmittedBookings(): SubmittedBooking[] {
  try {
    const bookings = JSON.parse(localStorage.getItem("futureforge-bookings") ?? "[]") as Array<Record<string, string>>;
    return bookings.map((booking) => ({
      patient: booking.payerName || "Patient",
      phone: "",
      email: "",
      date: booking.date,
      time: booking.time,
      doctor: booking.doctor,
      specialty: booking.specialty || "",
      reference: booking.reference,
      reason: booking.reason || "Not given",
      clinic: booking.clinic,
      fee: booking.fee,
      payerName: booking.payerName,
      paymentStatus: booking.paymentStatus,
      receiptName: booking.receiptName,
      receiptType: booking.receiptType,
      receiptData: booking.receiptData,
    }));
  } catch {
    return [];
  }
}

export function getAllAdminAppointments(): AdminAppointment[] {
  const submitted = getSubmittedBookings();
  const submittedReferences = new Set(submitted.map((booking) => booking.reference));
  return [...submitted, ...adminAppointments.filter((appointment) => !submittedReferences.has(appointment.reference))];
}

const patientContacts: Record<string, { phone: string; email: string }> = {
  "Bisi Alade": { phone: "08040000000", email: "bisi.alade@example.com" },
  "Fatima Sani": { phone: "08040000001", email: "fatima.sani@example.com" },
  "Chiamaka Eze": { phone: "08040000002", email: "chiamaka.eze@example.com" },
  "Sola Bankole": { phone: "08040000003", email: "sola.bankole@example.com" },
  "Nneka Ibe": { phone: "08040000004", email: "nneka.ibe@example.com" },
  "Ikenna Obi": { phone: "08040000005", email: "ikenna.obi@example.com" },
};

const allVisitNames = [...visits, ...visits, ...visits];

export const adminAppointments: AdminAppointment[] = allVisitNames.map((patient, index) => {
  const hour24 = 9 + (index % 6);
  const hour12 = hour24 % 12 || 12;
  const period = hour24 >= 12 ? "PM" : "AM";
  const doctor = doctors[index % doctors.length];
  const contact = patientContacts[patient] ?? { phone: "", email: "" };

  return {
    patient,
    phone: contact.phone,
    email: contact.email,
    date: "Friday 27 Nov 2026",
    time: `${hour12}:00 ${period} to ${hour12}:30 ${period}`,
    doctor: doctor[0],
    specialty: doctor[1],
    reference: index === 0 ? "KLQ-L6SZWE" : `KLQ-${index}84652`,
    reason: "Not given",
  };
});
