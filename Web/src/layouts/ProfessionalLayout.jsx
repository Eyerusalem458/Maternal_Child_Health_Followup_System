import MainLayout from "./MainLayout";

const links = [
  { to: "/professional", label: "Dashboard", end: true },
  { to: "/professional/referrals", label: "Incoming Referrals" },
];

export default function ProfessionalLayout() {
  return <MainLayout links={links} />;
}
