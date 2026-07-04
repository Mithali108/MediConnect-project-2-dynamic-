const DEMO_USER_KEY = 'mediconnect-demo-user'

const demoUsers = [
  { uid: 'patient-1', name: 'Mithali Gatty', email: 'mithali@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-2', name: 'Rahul Shetty', email: 'rahul@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-3', name: 'Sneha Rao', email: 'sneha@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-4', name: 'Aditya Kulkarni', email: 'aditya@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-5', name: 'Aishwarya Pai', email: 'aishwarya@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-6', name: 'Nisha Fernandes', email: 'nisha@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-7', name: 'Kiran Acharya', email: 'kiran@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-8', name: 'Akash Shetty', email: 'akash@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-9', name: 'Pooja Nair', email: 'pooja@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'patient-10', name: 'Varun Bhat', email: 'varun@mediconnect.com', role: 'patient', password: 'Patient123' },
  { uid: 'doctor-anjali', name: 'Dr. Anjali Sharma', email: 'dr.anjali@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'K.S. Hegde Hospital', specialty: 'General Medicine' },
  { uid: 'doctor-vikram', name: 'Dr. Vikram Rao', email: 'dr.vikram@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'K.S. Hegde Hospital', specialty: 'Cardiology' },
  { uid: 'doctor-neha', name: 'Dr. Neha Iyer', email: 'dr.neha@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Yenepoya Hospital', specialty: 'Dermatology' },
  { uid: 'doctor-arjun', name: 'Dr. Arjun Nair', email: 'dr.arjun@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Yenepoya Hospital', specialty: 'Orthopedics' },
  { uid: 'doctor-priya', name: 'Dr. Priya Menon', email: 'dr.priya@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Father Muller Hospital', specialty: 'Pediatrics' },
  { uid: 'doctor-rohan', name: 'Dr. Rohan D\'Souza', email: 'dr.rohan@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Father Muller Hospital', specialty: 'ENT' },
  { uid: 'doctor-meera', name: 'Dr. Meera Shetty', email: 'dr.meera@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'KMC Hospital', specialty: 'Gynecology' },
  { uid: 'doctor-karthik', name: 'Dr. Karthik Bhat', email: 'dr.karthik@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'KMC Hospital', specialty: 'Neurology' },
  { uid: 'doctor-kavya', name: 'Dr. Kavya Pai', email: 'dr.kavya@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Wenlock Hospital', specialty: 'Ophthalmology' },
  { uid: 'doctor-nikhil', name: 'Dr. Nikhil Kamath', email: 'dr.nikhil@mediconnect.com', role: 'doctor', password: 'Doctor123', hospital: 'Wenlock Hospital', specialty: 'Pulmonology' },
]

export const login = (email, password) => {
  const matchedUser = demoUsers.find(
    (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
  )

  if (!matchedUser) {
    return Promise.reject(new Error('Invalid credentials'))
  }

  const { password: _password, ...userWithoutPassword } = matchedUser
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(userWithoutPassword))

  return Promise.resolve(userWithoutPassword)
}

export const logout = () => {
  localStorage.removeItem(DEMO_USER_KEY)
  return Promise.resolve()
}

export const getCurrentDemoUser = () => {
  if (typeof window === 'undefined') {
    return null
  }

  const storedUser = localStorage.getItem(DEMO_USER_KEY)
  return storedUser ? JSON.parse(storedUser) : null
}
