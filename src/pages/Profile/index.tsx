import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


const profilePageText = {
  title: "Profile",
  detailsHeading: "Your details",
  fullName: "Full name",
  phoneNumber: "Phone number",
  phonePlaceholder: "eg 9878767866",
  phoneHint: "11 digit starting first with 0 or +234.",
  dateOfBirth: "Date of birth",
  email: "Email",
  emailHelp: "To change your email, contact us through the Help centre.",
  saveDetails: "Save details",
  emergencyHeading: "Emergency contact",
  emergencyHelp: "Someone the clinic can call if they cannot reach you.",
  optional: "(Optional)",
  relationship: "Relationship",
  relationshipPlaceholder: "e.g. Brother",
  saveContact: "Save contact",
  passwordHeading: "Password",
  passwordHelp: "Change the password you use to log in.",
  changePassword: "Change password",
  detailsSaved: "Your details have been saved.",
  contactSaved: "Emergency contact has been saved.",
  passwordUpdated: "Your password has been updated.",
  logout: "⇥  Log out",
};

type PatientProfile = {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelationship: string;
};

function getPatientProfile(): PatientProfile {
  let saved: Partial<PatientProfile>;
  try {
    saved = JSON.parse(localStorage.getItem("futureforge-profile") ?? "{}") as Partial<PatientProfile>;
  } catch {
    saved = {};
  }

  return {
    name: saved.name ?? localStorage.getItem("futureforge-name") ?? "",
    email: saved.email ?? localStorage.getItem("futureforge-email") ?? "",
    phone: saved.phone ?? localStorage.getItem("futureforge-phone") ?? "",
    dateOfBirth: saved.dateOfBirth ?? "",
    emergencyName: saved.emergencyName ?? "",
    emergencyPhone: saved.emergencyPhone ?? "",
    emergencyRelationship: saved.emergencyRelationship ?? "",
  };
}

const inputClassName = "mt-2 h-12 w-full rounded-md border border-[#cfd5df] bg-white px-3.5 text-sm text-[#142653] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const labelClassName = "block text-[11px] font-semibold text-[#142653]";

export function ProfilePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(getPatientProfile);
  const routeNotice = (location.state as { notice?: string } | null)?.notice ?? "";
  const [notice, setNotice] = useState(routeNotice);

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  const updateProfile = (key: keyof PatientProfile, value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setNotice("");
  };

  const saveDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem("futureforge-profile", JSON.stringify(profile));
    localStorage.setItem("futureforge-name", profile.name);
    localStorage.setItem("futureforge-email", profile.email);
    localStorage.setItem("futureforge-phone", profile.phone);
    setNotice(profilePageText.detailsSaved);
  };

  const saveEmergencyContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem("futureforge-profile", JSON.stringify(profile));
    setNotice(profilePageText.contactSaved);
  };

  const logout = () => {
    localStorage.removeItem("futureforge-authenticated");
    localStorage.removeItem("futureforge-access-token");
    localStorage.removeItem("futureforge-email");
    localStorage.removeItem("futureforge-name");
    navigate("/", { replace: true });
  };

  const initials = profile.name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "CE";

  return (
    <main className="min-h-[75vh] bg-[#f4f9fd] px-4 py-7 text-[#142653] sm:py-10">
      <div className="mx-auto max-w-xl">
        <header className="mb-6 flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-[#dceaff] text-sm font-bold text-blue-700">{initials}</span>
          <div className="min-w-0">
            <h1 className="text-xl font-bold">{profilePageText.title}</h1>
            {profile.email && <p className="mt-0.5 truncate text-[11px] text-slate-500">{profile.email}</p>}
          </div>
        </header>

        <form onSubmit={saveDetails} className="mb-5 rounded-2xl border border-[#d7e2f3] bg-white p-5 sm:p-7">
          <h2 className="mb-6 text-lg font-bold">{profilePageText.detailsHeading}</h2>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.fullName}
            <input className={inputClassName} type="text" value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} placeholder="Placeholder" />
          </label>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.phoneNumber}
            <input className={inputClassName} type="tel" value={profile.phone} onChange={(event) => updateProfile("phone", event.target.value)} placeholder={profilePageText.phonePlaceholder} />
            <span className="mt-1 block text-[9px] font-normal text-slate-500">{profilePageText.phoneHint}</span>
          </label>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.dateOfBirth}
            <input className={inputClassName} type="date" value={profile.dateOfBirth} onChange={(event) => updateProfile("dateOfBirth", event.target.value)} />
          </label>
          <div className={`${labelClassName} mb-5`}>
            {profilePageText.email}
            <p className="mt-1 font-normal text-slate-500">{profilePageText.emailHelp}</p>
            <p className="mt-2 rounded-md bg-slate-50 px-3 py-2 text-xs font-normal text-slate-500">{profile.email || "—"}</p>
          </div>
          <button type="submit" className="rounded-full bg-[#244fe0] px-4 py-2.5 text-[11px] font-semibold text-white hover:bg-blue-800">{profilePageText.saveDetails}</button>
        </form>

        <form onSubmit={saveEmergencyContact} className="mb-5 rounded-2xl border border-[#d7e2f3] bg-white p-5 sm:p-7">
          <h2 className="text-lg font-bold">{profilePageText.emergencyHeading}</h2>
          <p className="mb-6 mt-2 max-w-xs text-xs leading-5 text-slate-500">{profilePageText.emergencyHelp}</p>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.fullName} {profilePageText.optional}
            <input className={inputClassName} type="text" value={profile.emergencyName} onChange={(event) => updateProfile("emergencyName", event.target.value)} placeholder="Placeholder" />
          </label>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.phoneNumber} {profilePageText.optional}
            <input className={inputClassName} type="tel" value={profile.emergencyPhone} onChange={(event) => updateProfile("emergencyPhone", event.target.value)} placeholder={profilePageText.phonePlaceholder} />
          </label>
          <label className={`${labelClassName} mb-5`}>
            {profilePageText.relationship} {profilePageText.optional}
            <input className={inputClassName} type="text" value={profile.emergencyRelationship} onChange={(event) => updateProfile("emergencyRelationship", event.target.value)} placeholder={profilePageText.relationshipPlaceholder} />
          </label>
          <button type="submit" className="rounded-full bg-[#244fe0] px-4 py-2.5 text-[11px] font-semibold text-white hover:bg-blue-800">{profilePageText.saveContact}</button>
        </form>

        <section className="mb-5 rounded-2xl border border-[#d7e2f3] bg-white p-5 sm:p-7">
          <h2 className="text-lg font-bold">{profilePageText.passwordHeading}</h2>
          <p className="mt-2 text-xs text-slate-500">{profilePageText.passwordHelp}</p>
          <Link to="/profile/change-password" className="mt-3 inline-flex rounded-full border border-[#dce6f8] px-4 py-2 text-[11px] font-semibold text-blue-700 hover:bg-blue-50">{profilePageText.changePassword}</Link>
        </section>

        {notice && <p role="status" className="mb-3 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">{notice}</p>}
        <div className="text-center">
          <button type="button" onClick={logout} className="rounded-lg border border-[#aebbd0] px-8 py-2 text-xs text-[#142653] hover:bg-white">{profilePageText.logout}</button>
        </div>
      </div>
    </main>
  );
}
