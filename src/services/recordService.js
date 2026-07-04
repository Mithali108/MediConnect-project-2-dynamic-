const RECORDS_STORAGE_KEY = 'mediconnect-demo-records'

const seedRecords = [
  {
    id: 'record-1',
    patientId: 'patient-1',
    title: 'Annual Physical Examination',
    date: '2026-06-15',
  },
  {
    id: 'record-2',
    patientId: 'patient-1',
    title: 'Routine Blood Test',
    date: '2026-06-22',
  },
]

export const fetchMedicalRecords = async (patientId) => {
  if (typeof window === 'undefined') {
    return []
  }

  const storedRecords = localStorage.getItem(RECORDS_STORAGE_KEY)
  if (storedRecords) {
    return JSON.parse(storedRecords).filter((record) => record.patientId === patientId)
  }

  localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(seedRecords))
  return seedRecords.filter((record) => record.patientId === patientId)
}
