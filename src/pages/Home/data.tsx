import type { ReactNode } from "react";
import { DentistryIcon } from "../../assets/icons/dentistry";
import { EntIcon } from "../../assets/icons/ent";
import { EyeIcon } from "../../assets/icons/eye";
import { FertilityIcon } from "../../assets/icons/fertility";
import { GenmedIcon } from "../../assets/icons/genmed";
import { PediatricIcon } from "../../assets/icons/pediatric";

// EDITABLE HOME PAGE DATA
// Update these lists to change the specialties, instructions, areas, clinics, doctors, hours, and fees shown on the home and clinic detail pages.
export const specialities: { title: string; description: string; icon: ReactNode }[] = [
  { title: "Paediatric", description: "For babies and children", icon: <PediatricIcon /> },
  { title: "Dentistry", description: "Teeth and gums", icon: <DentistryIcon /> },
  { title: "ENT (Ear, Nose and Throat)", description: "Ear, nose and throat care", icon: <EntIcon /> },
  { title: "Fertility clinic", description: "Help with getting pregnant", icon: <FertilityIcon /> },
  { title: "General Medicine", description: "Everyday health problems", icon: <GenmedIcon /> },
  { title: "Eye Clinic (Ophthalmology)", description: "Eye tests and eye care", icon: <EyeIcon /> },
];

export const steps = [
  { title: "Find a clinic", description: "Search by area or speciality and compare opening hours" },
  { title: "Book an appointment", description: "Pick a time slot that works for you" },
  { title: "Get treated", description: "Visit the clinic and receive your care" },
];

export const localGovernments = [
  "Agege", "Ajeromi-ifelodun", "Alimosho", "Amuwo-Odofin", "Apapa", "Badagry", "Epe", "Eti-Osa", "Ibeju-Lekki", "Ifako-Ijaye", "Ikeja", "Ikorodu", "Kosofe", "Lagos-Island", "Lagos Mainland", "Mushin", "Ojo", "Oshodi-Isolo", "Shomolu", "Surulere",
];

export const clinics = [
  { name: "Greenfield Family Clinic", location: "12 Allen Avenue, Ikeja, Lagos", specialties: ["General Medicine", "Paediatric"], hours: "Opens Mon to Fri, 8am to 5pm", phone: "08034434949", doctors: [{ name: "Dr. Amaka Obi", specialty: "General Medicine", hours: "Mon to Fri, 8am to 5pm", fee: "₦5,000" }, { name: "Dr. Tunde Bello", specialty: "Paediatric", hours: "Tue and Thu, 2:00pm to 5:00pm", fee: "₦5,000" }] },
  { name: "Clearview Eye Center", location: "Maryland, Ikeja, Lagos", specialties: ["Eye clinic"], hours: "Opens Mon to Sat, 8am to 5pm", phone: "08034434950", doctors: [{ name: "Dr. Chidi Okafor", specialty: "Ophthalmology", hours: "Mon to Sat, 8am to 5pm", fee: "₦10,000" }] },
  { name: "Bright Smile Dental", location: "Sabo, Ikorodu, Lagos", specialties: ["Dentistry"], hours: "Opens Mon to Fri, 8am to 5pm", phone: "08034434951", doctors: [{ name: "Dr. Adaeze Eze", specialty: "Dentistry", hours: "Mon to Fri, 8am to 5pm", fee: "₦5,000" }] },
  { name: "Little Steps Paediatrics", location: "Alimosho, Lagos", specialties: ["ENT", "Paediatric"], hours: "Opens Mon to Sat, 8am to 5pm", phone: "08034434952", doctors: [{ name: "Dr. Kemi Adeyemi", specialty: "Paediatric", hours: "Mon to Sat, 8am to 5pm", fee: "₦5,000" }, { name: "Dr. Femi Balogun", specialty: "ENT", hours: "Tue and Thu, 2:00pm to 5:00pm", fee: "₦5,000" }] },
];
