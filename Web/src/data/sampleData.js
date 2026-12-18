// SAMPLE DATA ONLY - used while the backend is not connected (mock mode).
// Replace with real API calls by setting VITE_USE_MOCK=false in .env

const daysFromNow = (n) => {
  const d = new Date();
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
};

export const facilities = [
  "Addis Ababa Health Center",
  "Yeka Health Post",
  "Bole Health Post",
  "Kolfe Health Post",
  "Arada Health Post",
];

export const hews = [
  { id: "HEW-01", name: "Meseret Alemu", facility: "Yeka Health Post" },
  { id: "HEW-02", name: "Tsion Kebede", facility: "Bole Health Post" },
  { id: "HEW-03", name: "Almaz Worku", facility: "Kolfe Health Post" },
  { id: "HEW-04", name: "Birhan Desta", facility: "Arada Health Post" },
  { id: "HEW-05", name: "Senait Tadele", facility: "Addis Ababa Health Center" },
];

export const sampleMothers = [
  { id: "M-001", name: "Almaz Tadesse", age: 28, phone: "0911 20 11 01", facility: "Yeka Health Post", hew: "Meseret Alemu", stage: "Pregnant", weeks: 34, edd: daysFromNow(42), risk: "high", visits: 5, lastVisit: daysFromNow(-3), notes: "High blood pressure, referred for specialist review." },
  { id: "M-002", name: "Selam Girma", age: 25, phone: "0911 20 11 02", facility: "Bole Health Post", hew: "Tsion Kebede", stage: "Postnatal", weeks: null, edd: null, risk: "normal", visits: 4, lastVisit: daysFromNow(-6), notes: "Delivered 3 weeks ago. Breastfeeding well." },
  { id: "M-003", name: "Marta Haile", age: 31, phone: "0911 20 11 03", facility: "Kolfe Health Post", hew: "Almaz Worku", stage: "Pregnant", weeks: 28, edd: daysFromNow(84), risk: "high", visits: 3, lastVisit: daysFromNow(-12), notes: "Anemia suspected. Iron supplements started." },
  { id: "M-004", name: "Tigist Bekele", age: 22, phone: "0911 20 11 04", facility: "Arada Health Post", hew: "Birhan Desta", stage: "Postnatal", weeks: null, edd: null, risk: "normal", visits: 6, lastVisit: daysFromNow(-9), notes: "Child malnutrition follow-up in progress." },
  { id: "M-005", name: "Hiwot Mengistu", age: 34, phone: "0911 20 11 05", facility: "Addis Ababa Health Center", hew: "Senait Tadele", stage: "Pregnant", weeks: 37, edd: daysFromNow(21), risk: "high", visits: 7, lastVisit: daysFromNow(-2), notes: "Previous C-section. Delivery planned at hospital." },
  { id: "M-006", name: "Rahel Abebe", age: 27, phone: "0911 20 11 06", facility: "Yeka Health Post", hew: "Meseret Alemu", stage: "Postnatal", weeks: null, edd: null, risk: "normal", visits: 3, lastVisit: daysFromNow(-15), notes: "Child vaccination incomplete." },
  { id: "M-007", name: "Genet Alemu", age: 19, phone: "0911 20 11 07", facility: "Bole Health Post", hew: "Tsion Kebede", stage: "Pregnant", weeks: 12, edd: daysFromNow(196), risk: "high", visits: 2, lastVisit: daysFromNow(-1), notes: "Early pregnancy bleeding reported." },
  { id: "M-008", name: "Birtukan Ayele", age: 30, phone: "0911 20 11 08", facility: "Kolfe Health Post", hew: "Almaz Worku", stage: "Postnatal", weeks: null, edd: null, risk: "normal", visits: 5, lastVisit: daysFromNow(-20), notes: "Newborn jaundice resolved." },
  { id: "M-009", name: "Zewditu Kassa", age: 26, phone: "0911 20 11 09", facility: "Arada Health Post", hew: "Birhan Desta", stage: "Pregnant", weeks: 20, edd: daysFromNow(140), risk: "normal", visits: 3, lastVisit: daysFromNow(-7), notes: "Routine antenatal care." },
  { id: "M-010", name: "Aster Negash", age: 29, phone: "0911 20 11 10", facility: "Addis Ababa Health Center", hew: "Senait Tadele", stage: "Pregnant", weeks: 16, edd: daysFromNow(168), risk: "normal", visits: 2, lastVisit: daysFromNow(-10), notes: "Routine antenatal care." },
  { id: "M-011", name: "Yeshi Lemma", age: 33, phone: "0911 20 11 11", facility: "Yeka Health Post", hew: "Meseret Alemu", stage: "Postnatal", weeks: null, edd: null, risk: "normal", visits: 4, lastVisit: daysFromNow(-25), notes: "Family planning counselling given." },
  { id: "M-012", name: "Konjit Dagne", age: 24, phone: "0911 20 11 12", facility: "Bole Health Post", hew: "Tsion Kebede", stage: "Pregnant", weeks: 31, edd: daysFromNow(63), risk: "normal", visits: 4, lastVisit: daysFromNow(-4), notes: "Routine antenatal care." },
];

export const sampleChildren = [
  { id: "C-001", name: "Abel Girma", motherName: "Selam Girma", sex: "Male", ageMonths: 3, facility: "Bole Health Post", hew: "Tsion Kebede", vaccination: "partial", nutrition: "normal", weightKg: 5.8, lastVisit: daysFromNow(-6), notes: "Pentavalent 1 given. Next dose due soon." },
  { id: "C-002", name: "Dawit Bekele", sex: "Male", motherName: "Tigist Bekele", ageMonths: 14, facility: "Arada Health Post", hew: "Birhan Desta", vaccination: "complete", nutrition: "moderate", weightKg: 8.1, lastVisit: daysFromNow(-9), notes: "MUAC 11 cm. Enrolled in feeding program." },
  { id: "C-003", name: "Kidus Abebe", sex: "Male", motherName: "Rahel Abebe", ageMonths: 9, facility: "Yeka Health Post", hew: "Meseret Alemu", vaccination: "overdue", nutrition: "normal", weightKg: 8.4, lastVisit: daysFromNow(-15), notes: "Missed pentavalent 2 and 3." },
  { id: "C-004", name: "Nahom Ayele", sex: "Male", motherName: "Birtukan Ayele", ageMonths: 1, facility: "Kolfe Health Post", hew: "Almaz Worku", vaccination: "partial", nutrition: "normal", weightKg: 4.2, lastVisit: daysFromNow(-20), notes: "Jaundice treated. BCG and polio 0 given." },
  { id: "C-005", name: "Lidya Yonas", sex: "Female", motherName: "Yeshi Lemma", ageMonths: 18, facility: "Yeka Health Post", hew: "Meseret Alemu", vaccination: "complete", nutrition: "normal", weightKg: 10.3, lastVisit: daysFromNow(-25), notes: "Growth on track." },
  { id: "C-006", name: "Eden Samuel", sex: "Female", motherName: "Marta Haile", ageMonths: 30, facility: "Kolfe Health Post", hew: "Almaz Worku", vaccination: "complete", nutrition: "severe", weightKg: 9.0, lastVisit: daysFromNow(-5), notes: "Severe acute malnutrition. Referred for inpatient care." },
  { id: "C-007", name: "Yohannes Tefera", sex: "Male", motherName: "Zewditu Kassa", ageMonths: 6, facility: "Arada Health Post", hew: "Birhan Desta", vaccination: "partial", nutrition: "normal", weightKg: 7.2, lastVisit: daysFromNow(-8), notes: "Started complementary feeding." },
  { id: "C-008", name: "Bethel Tilahun", sex: "Female", motherName: "Aster Negash", ageMonths: 22, facility: "Addis Ababa Health Center", hew: "Senait Tadele", vaccination: "overdue", nutrition: "moderate", weightKg: 9.7, lastVisit: daysFromNow(-30), notes: "Measles dose overdue." },
  { id: "C-009", name: "Samrawit Fikru", sex: "Female", motherName: "Konjit Dagne", ageMonths: 11, facility: "Bole Health Post", hew: "Tsion Kebede", vaccination: "complete", nutrition: "normal", weightKg: 9.1, lastVisit: daysFromNow(-11), notes: "Growth on track." },
  { id: "C-010", name: "Naol Gemechu", sex: "Male", motherName: "Hiwot Mengistu", ageMonths: 40, facility: "Addis Ababa Health Center", hew: "Senait Tadele", vaccination: "complete", nutrition: "normal", weightKg: 14.2, lastVisit: daysFromNow(-18), notes: "Routine check." },
];

export const sampleAppointments = [
  { id: "APT-001", mother: "Almaz Tadesse", child: "-", type: "Antenatal care", date: daysFromNow(0), facility: "Yeka Health Post", hew: "Meseret Alemu", status: "scheduled" },
  { id: "APT-002", mother: "Selam Girma", child: "Abel Girma", type: "Immunization", date: daysFromNow(1), facility: "Bole Health Post", hew: "Tsion Kebede", status: "scheduled" },
  { id: "APT-003", mother: "Marta Haile", child: "Eden Samuel", type: "Growth monitoring", date: daysFromNow(-1), facility: "Kolfe Health Post", hew: "Almaz Worku", status: "completed" },
  { id: "APT-004", mother: "Tigist Bekele", child: "Dawit Bekele", type: "Nutrition review", date: daysFromNow(-2), facility: "Arada Health Post", hew: "Birhan Desta", status: "completed" },
  { id: "APT-005", mother: "Hiwot Mengistu", child: "-", type: "Antenatal care", date: daysFromNow(2), facility: "Addis Ababa Health Center", hew: "Senait Tadele", status: "scheduled" },
  { id: "APT-006", mother: "Rahel Abebe", child: "Kidus Abebe", type: "Immunization", date: daysFromNow(-4), facility: "Yeka Health Post", hew: "Meseret Alemu", status: "missed" },
  { id: "APT-007", mother: "Genet Alemu", child: "-", type: "Antenatal care", date: daysFromNow(3), facility: "Bole Health Post", hew: "Tsion Kebede", status: "scheduled" },
  { id: "APT-008", mother: "Birtukan Ayele", child: "Nahom Ayele", type: "Postnatal care", date: daysFromNow(-6), facility: "Kolfe Health Post", hew: "Almaz Worku", status: "completed" },
  { id: "APT-009", mother: "Zewditu Kassa", child: "-", type: "Antenatal care", date: daysFromNow(5), facility: "Arada Health Post", hew: "Birhan Desta", status: "scheduled" },
  { id: "APT-010", mother: "Aster Negash", child: "Bethel Tilahun", type: "Immunization", date: daysFromNow(-8), facility: "Addis Ababa Health Center", hew: "Senait Tadele", status: "missed" },
  { id: "APT-011", mother: "Konjit Dagne", child: "-", type: "Antenatal care", date: daysFromNow(7), facility: "Bole Health Post", hew: "Tsion Kebede", status: "scheduled" },
  { id: "APT-012", mother: "Yeshi Lemma", child: "Lidya Yonas", type: "Family planning", date: daysFromNow(-10), facility: "Yeka Health Post", hew: "Meseret Alemu", status: "completed" },
  { id: "APT-013", mother: "Almaz Tadesse", child: "-", type: "Antenatal care", date: daysFromNow(-14), facility: "Yeka Health Post", hew: "Meseret Alemu", status: "cancelled" },
  { id: "APT-014", mother: "Hiwot Mengistu", child: "Naol Gemechu", type: "Growth monitoring", date: daysFromNow(10), facility: "Addis Ababa Health Center", hew: "Senait Tadele", status: "scheduled" },
];

export const sampleFollowups = [
  { id: "FU-001", patient: "Almaz Tadesse", type: "Mother", reason: "Blood pressure recheck", dueDate: daysFromNow(1), hew: "Meseret Alemu", facility: "Yeka Health Post", priority: "urgent", status: "pending", notes: "BP 150/100 at last visit. Needs recheck within 48 hours." },
  { id: "FU-002", patient: "Eden Samuel", type: "Child", reason: "Severe malnutrition review", dueDate: daysFromNow(-2), hew: "Almaz Worku", facility: "Kolfe Health Post", priority: "urgent", status: "overdue", notes: "Referred for inpatient care. Confirm admission." },
  { id: "FU-003", patient: "Kidus Abebe", type: "Child", reason: "Missed pentavalent doses", dueDate: daysFromNow(-5), hew: "Meseret Alemu", facility: "Yeka Health Post", priority: "normal", status: "overdue", notes: "Reschedule vaccination visit." },
  { id: "FU-004", patient: "Marta Haile", type: "Mother", reason: "Anemia follow-up", dueDate: daysFromNow(3), hew: "Almaz Worku", facility: "Kolfe Health Post", priority: "normal", status: "pending", notes: "Check hemoglobin after 4 weeks of iron." },
  { id: "FU-005", patient: "Dawit Bekele", type: "Child", reason: "Feeding program weight check", dueDate: daysFromNow(-1), hew: "Birhan Desta", facility: "Arada Health Post", priority: "normal", status: "completed", notes: "Weight gain 200 g." },
  { id: "FU-006", patient: "Genet Alemu", type: "Mother", reason: "Early pregnancy bleeding", dueDate: daysFromNow(0), hew: "Tsion Kebede", facility: "Bole Health Post", priority: "urgent", status: "pending", notes: "Ultrasound result needed." },
  { id: "FU-007", patient: "Hiwot Mengistu", type: "Mother", reason: "Delivery plan confirmation", dueDate: daysFromNow(4), hew: "Senait Tadele", facility: "Addis Ababa Health Center", priority: "normal", status: "pending", notes: "Confirm transport and hospital booking." },
  { id: "FU-008", patient: "Bethel Tilahun", type: "Child", reason: "Measles dose overdue", dueDate: daysFromNow(-9), hew: "Senait Tadele", facility: "Addis Ababa Health Center", priority: "normal", status: "overdue", notes: "Mother not reachable by phone." },
  { id: "FU-009", patient: "Nahom Ayele", type: "Child", reason: "Newborn jaundice check", dueDate: daysFromNow(-7), hew: "Almaz Worku", facility: "Kolfe Health Post", priority: "normal", status: "completed", notes: "Resolved." },
  { id: "FU-010", patient: "Selam Girma", type: "Mother", reason: "Postnatal check (6 weeks)", dueDate: daysFromNow(6), hew: "Tsion Kebede", facility: "Bole Health Post", priority: "normal", status: "pending", notes: "" },
  { id: "FU-011", patient: "Tigist Bekele", type: "Mother", reason: "Family planning counselling", dueDate: daysFromNow(-3), hew: "Birhan Desta", facility: "Arada Health Post", priority: "normal", status: "completed", notes: "Method selected." },
  { id: "FU-012", patient: "Zewditu Kassa", type: "Mother", reason: "Routine antenatal reminder", dueDate: daysFromNow(8), hew: "Birhan Desta", facility: "Arada Health Post", priority: "normal", status: "pending", notes: "" },
];

export const sampleHomeVisits = [
  { id: "HV-001", mother: "Almaz Tadesse", hew: "Meseret Alemu", facility: "Yeka Health Post", date: daysFromNow(1), purpose: "Danger sign check", status: "scheduled", findings: "" },
  { id: "HV-002", mother: "Selam Girma", hew: "Tsion Kebede", facility: "Bole Health Post", date: daysFromNow(-2), purpose: "Postnatal visit", status: "completed", findings: "Mother and baby well. Exclusive breastfeeding confirmed." },
  { id: "HV-003", mother: "Marta Haile", hew: "Almaz Worku", facility: "Kolfe Health Post", date: daysFromNow(-4), purpose: "Defaulter tracing", status: "completed", findings: "Mother had no transport money. Arranged next visit." },
  { id: "HV-004", mother: "Rahel Abebe", hew: "Meseret Alemu", facility: "Yeka Health Post", date: daysFromNow(-6), purpose: "Immunization reminder", status: "missed", findings: "Family not at home." },
  { id: "HV-005", mother: "Genet Alemu", hew: "Tsion Kebede", facility: "Bole Health Post", date: daysFromNow(0), purpose: "Bleeding follow-up", status: "scheduled", findings: "" },
  { id: "HV-006", mother: "Tigist Bekele", hew: "Birhan Desta", facility: "Arada Health Post", date: daysFromNow(-3), purpose: "Nutrition counselling", status: "completed", findings: "Demonstrated RUTF preparation." },
  { id: "HV-007", mother: "Hiwot Mengistu", hew: "Senait Tadele", facility: "Addis Ababa Health Center", date: daysFromNow(2), purpose: "Birth preparedness", status: "scheduled", findings: "" },
  { id: "HV-008", mother: "Aster Negash", hew: "Senait Tadele", facility: "Addis Ababa Health Center", date: daysFromNow(-9), purpose: "Defaulter tracing", status: "missed", findings: "Address could not be found." },
  { id: "HV-009", mother: "Birtukan Ayele", hew: "Almaz Worku", facility: "Kolfe Health Post", date: daysFromNow(-11), purpose: "Newborn check", status: "completed", findings: "Jaundice resolved." },
  { id: "HV-010", mother: "Zewditu Kassa", hew: "Birhan Desta", facility: "Arada Health Post", date: daysFromNow(4), purpose: "Routine antenatal visit", status: "scheduled", findings: "" },
  { id: "HV-011", mother: "Konjit Dagne", hew: "Tsion Kebede", facility: "Bole Health Post", date: daysFromNow(-13), purpose: "Routine antenatal visit", status: "completed", findings: "No danger signs." },
  { id: "HV-012", mother: "Yeshi Lemma", hew: "Meseret Alemu", facility: "Yeka Health Post", date: daysFromNow(-16), purpose: "Family planning", status: "completed", findings: "Counselled. Referred for implant." },
];

// Monthly trend used by the home visit chart (sample values)
export const homeVisitTrend = [
  { month: "Jul", completed: 118, missed: 14 },
  { month: "Aug", completed: 126, missed: 11 },
  { month: "Sep", completed: 134, missed: 16 },
  { month: "Oct", completed: 141, missed: 9 },
  { month: "Nov", completed: 149, missed: 12 },
  { month: "Dec", completed: 156, missed: 9 },
];

// Kept for compatibility: dashboard summary cards are now built from the data above
export const sampleStats = [
  { label: "Registered Mothers", value: sampleMothers.length, note: "Across all facilities", icon: "🤰" },
  { label: "Children", value: sampleChildren.length, note: "Under follow-up", icon: "👶" },
  { label: "Appointments", value: sampleAppointments.length, note: "Scheduled and past", icon: "📅" },
  { label: "Follow-ups", value: sampleFollowups.length, note: "Pending, overdue or done", icon: "🩺" },
  { label: "Home Visits", value: sampleHomeVisits.length, note: "Scheduled and past", icon: "🏠" },
];
