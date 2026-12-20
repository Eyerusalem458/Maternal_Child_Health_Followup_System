import api from "./axiosInstance";
import { getReferrals } from "./referral.api";
import {
  facilities,
  hews,
  homeVisitTrend,
  sampleAppointments,
  sampleChildren,
  sampleFollowups,
  sampleHomeVisits,
  sampleMothers,
} from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

const countBy = (list, key, values) =>
  values.map((v) => ({ name: v, value: list.filter((x) => x[key] === v).length }));

// keeps records whose date falls inside the optional from / to range (yyyy-mm-dd)
function inRange(dateValue, from, to) {
  const t = new Date(dateValue).getTime();
  if (from && t < new Date(from).getTime()) return false;
  if (to && t > new Date(to).getTime() + 86399999) return false;
  return true;
}

export async function getDashboardSummary() {
  if (!USE_MOCK) return api.get("/supervisor/dashboard");

  await delay();
  const referrals = (await getReferrals()).data.data;

  const overdueFollowups = sampleFollowups.filter((f) => f.status === "overdue");
  const urgentReferrals = referrals.filter((r) => r.priority === "urgent" && r.status === "pending");

  const summary = {
    stats: [
      { label: "Registered Mothers", value: sampleMothers.length, note: `${sampleMothers.filter((m) => m.risk === "high").length} high risk`, icon: "🤰" },
      { label: "Children", value: sampleChildren.length, note: `${sampleChildren.filter((c) => c.vaccination === "overdue").length} vaccination overdue`, icon: "👶" },
      { label: "Appointments", value: sampleAppointments.length, note: `${sampleAppointments.filter((a) => a.status === "missed").length} missed`, icon: "📅" },
      { label: "Follow-ups", value: sampleFollowups.length, note: `${overdueFollowups.length} overdue`, icon: "🩺" },
      { label: "Home Visits", value: sampleHomeVisits.length, note: `${sampleHomeVisits.filter((v) => v.status === "scheduled").length} scheduled`, icon: "🏠" },
      { label: "Referrals", value: referrals.length, note: `${urgentReferrals.length} urgent pending`, icon: "🏥" },
    ],
    appointmentsByStatus: countBy(sampleAppointments, "status", ["scheduled", "completed", "missed", "cancelled"]),
    followupsByStatus: countBy(sampleFollowups, "status", ["pending", "overdue", "completed"]),
    referralsByStatus: countBy(referrals, "status", ["pending", "accepted", "completed", "rejected"]),
    homeVisitTrend,
    hewActivity: hews.map((h) => ({
      name: h.name.split(" ")[0],
      visits: sampleHomeVisits.filter((v) => v.hew === h.name && v.status === "completed").length,
      followups: sampleFollowups.filter((f) => f.hew === h.name && f.status === "completed").length,
    })),
    attention: [
      ...overdueFollowups.map((f) => ({ id: f.id, kind: "Overdue follow-up", text: `${f.patient} - ${f.reason}`, where: f.facility })),
      ...urgentReferrals.map((r) => ({ id: r.id, kind: "Urgent referral", text: `${r.motherName} - ${r.reason}`, where: r.fromFacility })),
    ],
  };
  return { data: { success: true, data: summary } };
}

// One row per facility
export async function getFacilityReport(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/reports/facility", { params });

  await delay();
  const { from, to, facility } = params;
  const referrals = (await getReferrals()).data.data;

  const rows = facilities
    .filter((f) => !facility || f === facility)
    .map((f) => {
      const appts = sampleAppointments.filter((a) => a.facility === f && inRange(a.date, from, to));
      const fups = sampleFollowups.filter((x) => x.facility === f && inRange(x.dueDate, from, to));
      const visits = sampleHomeVisits.filter((v) => v.facility === f && inRange(v.date, from, to));
      return {
        id: f,
        facility: f,
        mothers: sampleMothers.filter((m) => m.facility === f).length,
        children: sampleChildren.filter((c) => c.facility === f).length,
        appointments: appts.length,
        missedAppointments: appts.filter((a) => a.status === "missed").length,
        followups: fups.length,
        overdueFollowups: fups.filter((x) => x.status === "overdue").length,
        homeVisits: visits.filter((v) => v.status === "completed").length,
        referrals: referrals.filter((r) => r.fromFacility === f && inRange(r.createdAt, from, to)).length,
      };
    });
  return { data: { success: true, data: rows } };
}

// One row per health extension worker (HEW)
export async function getHEWActivityReport(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/reports/hew-activity", { params });

  await delay();
  const { from, to, facility } = params;

  const rows = hews
    .filter((h) => !facility || h.facility === facility)
    .map((h) => {
      const visits = sampleHomeVisits.filter((v) => v.hew === h.name && inRange(v.date, from, to));
      const appts = sampleAppointments.filter((a) => a.hew === h.name && inRange(a.date, from, to));
      const fups = sampleFollowups.filter((f) => f.hew === h.name && inRange(f.dueDate, from, to));
      const done = visits.filter((v) => v.status === "completed").length;
      const planned = visits.filter((v) => v.status !== "scheduled").length;
      return {
        id: h.id,
        hew: h.name,
        facility: h.facility,
        mothers: sampleMothers.filter((m) => m.hew === h.name).length,
        homeVisitsDone: done,
        homeVisitsMissed: visits.filter((v) => v.status === "missed").length,
        appointments: appts.length,
        followupsCompleted: fups.filter((f) => f.status === "completed").length,
        followupsOverdue: fups.filter((f) => f.status === "overdue").length,
        completionRate: planned ? Math.round((done / planned) * 100) : 0,
      };
    });
  return { data: { success: true, data: rows } };
}
