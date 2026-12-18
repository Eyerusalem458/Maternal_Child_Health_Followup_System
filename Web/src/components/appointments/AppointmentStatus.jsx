import { APPOINTMENT_LABELS } from "../../api/appointment.api";

export default function AppointmentStatus({ status }) {
  return <span className={`badge badge-${status}`}>{APPOINTMENT_LABELS[status] || status}</span>;
}
