export function ClinicProfilePage() {
  return <>
    <section className="profile">
      <h3 className="font-semibold text-lg">Details patients see</h3>
      {[["Clinic name", "Harbour Family Clinic"], ["Street address", "14 Aderiran Ogunsanya Street, Surulere, Lagos"], ["Area", "Aderiran Ogunsanya"], ["Local government", "Surulere"], ["Phone number", "08012345601"]].map(([label, value]) => <p key={label}><b>{label}</b><small>{value}</small></p>)}
      <h3>Specialties</h3><p>● Paediatric&nbsp; Dentistry&nbsp; ENT&nbsp; Fertility Clinic ● General Medicine</p>
      <h3 className="font-semibold text-lg" >Opening hours</h3>
      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, i) => <p key={day}>{day} &nbsp; {i === 6 ? "Closed" : "8:00 AM to 6:00 PM"}</p>)}
    </section>
    <button className="primary">Save changes</button>
  </>;
}
