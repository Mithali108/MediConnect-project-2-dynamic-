const APPOINTMENTS_STORAGE_KEY = 'appointments'
const LEGACY_STORAGE_KEY = 'mediconnect-demo-appointments'

export const hospitals = [
  'K.S. Hegde Hospital',
  'Yenepoya Hospital',
  'Father Muller Hospital',
  'KMC Hospital',
  'Wenlock Hospital',
]

export const hospitalDoctorOptions = [
  {
    hospital: 'K.S. Hegde Hospital',
    doctors: [
      { id: 'doctor-anjali', name: 'Dr. Anjali Sharma', specialty: 'General Medicine' },
      { id: 'doctor-vikram', name: 'Dr. Vikram Rao', specialty: 'Cardiology' },
    ],
  },
  {
    hospital: 'Yenepoya Hospital',
    doctors: [
      { id: 'doctor-neha', name: 'Dr. Neha Iyer', specialty: 'Dermatology' },
      { id: 'doctor-arjun', name: 'Dr. Arjun Nair', specialty: 'Orthopedics' },
    ],
  },
  {
    hospital: 'Father Muller Hospital',
    doctors: [
      { id: 'doctor-priya', name: 'Dr. Priya Menon', specialty: 'Pediatrics' },
      { id: 'doctor-rohan', name: 'Dr. Rohan D\'Souza', specialty: 'ENT' },
    ],
  },
  {
    hospital: 'KMC Hospital',
    doctors: [
      { id: 'doctor-meera', name: 'Dr. Meera Shetty', specialty: 'Gynecology' },
      { id: 'doctor-karthik', name: 'Dr. Karthik Bhat', specialty: 'Neurology' },
    ],
  },
  {
    hospital: 'Wenlock Hospital',
    doctors: [
      { id: 'doctor-kavya', name: 'Dr. Kavya Pai', specialty: 'Ophthalmology' },
      { id: 'doctor-nikhil', name: 'Dr. Nikhil Kamath', specialty: 'Pulmonology' },
    ],
  },
]

export const getDoctorsByHospital = (hospital) => {
  const selectedHospital = hospitalDoctorOptions.find((entry) => entry.hospital === hospital)
  return selectedHospital ? selectedHospital.doctors : []
}

const notifyAppointmentUpdate = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('appointments:updated'))
  }
}

const normalizeAppointment = (appointment, fallbackId) => ({
  appointmentId: appointment.appointmentId || appointment.id || fallbackId,
  patientId: appointment.patientId || '',
  patientName: appointment.patientName || '',
  patientEmail: appointment.patientEmail || '',
  hospital: appointment.hospital || '',
  doctorId: appointment.doctorId || '',
  doctorName: appointment.doctorName || '',
  specialty: appointment.specialty || '',
  appointmentDate: appointment.appointmentDate || appointment.date || '',
  appointmentTime: appointment.appointmentTime || appointment.time || '',
  reason: appointment.reason || '',
  status: appointment.status || 'Pending',
})

const readAppointments = () => {
  if (typeof window === 'undefined') {
    return []
  }

  const storedAppointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY)
  if (storedAppointments) {
    const parsedAppointments = JSON.parse(storedAppointments)
    if (Array.isArray(parsedAppointments)) {
      return parsedAppointments.map((appointment, index) => normalizeAppointment(appointment, `appt-${index + 1}`))
    }
  }

  return []
}

const writeAppointments = (appointments) => {
  localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments))
  notifyAppointmentUpdate()
}

export const fetchAppointments = async (userId, role) => {
  const appointments = readAppointments()
  return role === 'doctor'
    ? appointments.filter((appointment) => appointment.doctorId === userId)
    : appointments.filter((appointment) => appointment.patientId === userId)
}

export const bookAppointment = async (appointment) => {
  const appointments = readAppointments()
  const newAppointment = normalizeAppointment(appointment, `appt-${Date.now()}`)
  const nextAppointments = [newAppointment, ...appointments]

  writeAppointments(nextAppointments)
  return newAppointment
}

export const cancelAppointment = async (appointmentId) => {
  const appointments = readAppointments()
  const filteredAppointments = appointments.filter((appointment) => appointment.appointmentId !== appointmentId)
  writeAppointments(filteredAppointments)
  return { success: true }
}

export const updateAppointmentStatus = async (appointmentId, status) => {
  const appointments = readAppointments()
  const updatedAppointments = appointments.map((appointment) =>
    appointment.appointmentId === appointmentId ? { ...appointment, status } : appointment
  )

  writeAppointments(updatedAppointments)
  return updatedAppointments.find((appointment) => appointment.appointmentId === appointmentId)
}

export const subscribeToAppointmentUpdates = (callback) => {
  if (typeof window === 'undefined') {
    return () => {}
  }

  const handleUpdate = () => callback(readAppointments())
  window.addEventListener('appointments:updated', handleUpdate)

  return () => window.removeEventListener('appointments:updated', handleUpdate)
}
