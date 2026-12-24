// Supervisor sample store (saved in this browser). Replace with real requests when the backend is ready.
import { hews as baseHews, facilities } from '../data/sampleData'

export { facilities }
const KEY = 'mekenet_supervisor_v2'

export const day = (n = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const newId = (p) => `${p}-${Date.now().toString(36).toUpperCase()}`
export const isOverdue = (t) => !['Completed', 'Reviewed'].includes(t.status) && t.due < day()

function seed() {
  const hews = baseHews.map((h, i) => ({ ...h, phone: `0900 000 00${i + 1}`, active: true, duties: 'Maternal and child follow-up' }))
  const statuses = ['Present', 'Late', 'Present', 'Absent', 'On leave']
  const attendance = []
  for (let n = 0; n < 5; n++) {
    hews.forEach((h, i) => {
      const status = statuses[(i + n) % 5]
      const here = status === 'Present' || status === 'Late'
      attendance.push({ id: `A-${n}-${i}`, hewId: h.id, date: day(-n), status,
        checkIn: here ? (status === 'Late' ? '08:40' : '07:55') : '', checkOut: here && n ? '17:00' : '', note: '' })
    })
  }
  return {
    hews, attendance,
    schedules: hews.map((h) => ({ id: `S-${h.id}`, hewId: h.id, days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], start: '08:00', end: '17:00', from: day(-30) })),
    requests: [
      { id: 'R-1', hewId: 'HEW-04', type: 'Correction', date: day(), detail: 'I was on a household visit, please mark present.', status: 'Pending' },
      { id: 'R-2', hewId: 'HEW-02', type: 'Leave', date: day(3), detail: 'Family leave', status: 'Pending' },
    ],
    tasks: [
      { id: 'T-1', hewId: 'HEW-01', title: 'Follow up high-risk mother', category: 'Maternal follow-up', priority: 'High', due: day(-1), status: 'Pending' },
      { id: 'T-2', hewId: 'HEW-02', title: 'Child vaccination follow-up', category: 'Child follow-up', priority: 'Medium', due: day(2), status: 'In progress' },
      { id: 'T-3', hewId: 'HEW-03', title: 'Household visit', category: 'Household visit', priority: 'Low', due: day(-2), status: 'Completed' },
    ],
    notifications: [
      { id: 'N-1', type: 'Referral', text: 'A referral is still pending.', date: day(), read: false },
      { id: 'N-2', type: 'Appointment', text: 'An appointment was missed.', date: day(-1), read: false },
      { id: 'N-3', type: 'Attendance', text: 'A correction request is waiting for review.', date: day(), read: false },
      { id: 'N-4', type: 'Task', text: 'HEW-03 completed a household visit.', date: day(-1), read: false },
      { id: 'N-5', type: 'Sync', text: 'Sample sync update: HEW-01 data received.', date: day(), read: false },
    ],
  }
}

export function getStore() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || seed()
  } catch {
    return seed()
  }
}
export function saveStore(store) {
  localStorage.setItem(KEY, JSON.stringify(store))
}
