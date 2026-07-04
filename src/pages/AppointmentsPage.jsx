import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { bookAppointment, fetchAppointments, getDoctorsByHospital, hospitals, subscribeToAppointmentUpdates, updateAppointmentStatus } from '../services/appointmentService'

const AppointmentsPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const selectedDoctor = location.state?.doctor

  const [selectedHospital, setSelectedHospital] = useState(selectedDoctor?.hospital || hospitals[0])
  const [selectedDoctorId, setSelectedDoctorId] = useState(selectedDoctor?.id || '')
  const [doctorName, setDoctorName] = useState(selectedDoctor?.name || '')
  const [specialty, setSpecialty] = useState(selectedDoctor?.specialty || '')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [reason, setReason] = useState('')
  const [message, setMessage] = useState('')
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)

  useEffect(() => {
    if (selectedDoctor) {
      setSelectedHospital(selectedDoctor.hospital || hospitals[0])
      setSelectedDoctorId(selectedDoctor.id || '')
      setDoctorName(selectedDoctor.name || '')
      setSpecialty(selectedDoctor.specialty || '')
    }
  }, [selectedDoctor])

  const refreshAppointments = async () => {
    if (!user || user.role !== 'doctor') return
    const doctorAppointments = await fetchAppointments(user.uid, 'doctor')
    setAppointments(doctorAppointments)
  }

  useEffect(() => {
    refreshAppointments()

    const unsubscribe = subscribeToAppointmentUpdates(() => {
      refreshAppointments()
    })

    return unsubscribe
  }, [user])

  const availableDoctors = getDoctorsByHospital(selectedHospital)

  const handleHospitalChange = (event) => {
    const nextHospital = event.target.value
    setSelectedHospital(nextHospital)
    setSelectedDoctorId('')
    setDoctorName('')
    setSpecialty('')
  }

  const handleDoctorChange = (event) => {
    const nextDoctorId = event.target.value
    setSelectedDoctorId(nextDoctorId)
    const nextDoctor = availableDoctors.find((doctor) => doctor.id === nextDoctorId)
    setDoctorName(nextDoctor?.name || '')
    setSpecialty(nextDoctor?.specialty || '')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!user) {
      navigate('/login')
      return
    }

    if (!selectedHospital || !selectedDoctorId || !appointmentDate || !appointmentTime || !reason) {
      setMessage('Please fill in all appointment details.')
      return
    }

    await bookAppointment({
      appointmentId: `appt-${Date.now()}`,
      patientId: user.uid,
      patientName: user.name,
      patientEmail: user.email,
      hospital: selectedHospital,
      doctorId: selectedDoctorId,
      doctorName,
      specialty,
      appointmentDate,
      appointmentTime,
      reason,
      status: 'Pending',
    })

    navigate('/dashboard')
  }

  const handleStatusChange = async (appointmentId, status) => {
    await updateAppointmentStatus(appointmentId, status)
    await refreshAppointments()
  }

  const isDoctorView = user?.role === 'doctor'

  return (
    <section className="appointments-page">

      {/* Header */}
      <div className="appointments-header">
        <div>
          <h1>{isDoctorView ? 'Scheduled Appointments' : 'Appointments'}</h1>
          <p>
            {isDoctorView
              ? 'Review and manage appointments assigned to you.'
              : 'View, manage, and schedule your healthcare appointments in one place.'}
          </p>
        </div>

        {!isDoctorView && (
          <button className="schedule-btn" type="button" onClick={() => navigate('/doctors')}>
            + Schedule Appointment
          </button>
        )}
      </div>

      {!isDoctorView ? (
        <>
          <div className="appointment-summary">
            <div className="summary-card">
              <h2>1</h2>
              <p>Selected Doctor</p>
            </div>

            <div className="summary-card">
              <h2>Pending</h2>
              <p>Booking Status</p>
            </div>

            <div className="summary-card">
              <h2>Demo</h2>
              <p>Local Session</p>
            </div>
          </div>

          <div className="appointments-list">
            <div className="appointment-card">
              <form onSubmit={handleSubmit}>
                <div className="appointment-info">
                  <h3>Book Appointment</h3>
                  <p>Complete the details below to confirm your visit.</p>
                </div>

                <div className="appointment-actions" style={{ display: 'block' }}>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Hospital
                    <select value={selectedHospital} onChange={handleHospitalChange} style={{ width: '100%', marginTop: '6px', padding: '8px' }}>
                      {hospitals.map((hospital) => (
                        <option key={hospital} value={hospital}>{hospital}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Doctor Name
                    <select value={selectedDoctorId} onChange={handleDoctorChange} style={{ width: '100%', marginTop: '6px', padding: '8px' }}>
                      <option value="">Select a doctor</option>
                      {availableDoctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
                      ))}
                    </select>
                  </label>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Specialty
                    <input type="text" value={specialty} readOnly style={{ width: '100%', marginTop: '6px', padding: '8px' }} />
                  </label>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Appointment Date
                    <input type="date" value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} style={{ width: '100%', marginTop: '6px', padding: '8px' }} />
                  </label>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Appointment Time
                    <input type="time" value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} style={{ width: '100%', marginTop: '6px', padding: '8px' }} />
                  </label>
                  <label style={{ display: 'block', marginBottom: '10px' }}>
                    Reason for Visit
                    <textarea value={reason} onChange={(e) => setReason(e.target.value)} style={{ width: '100%', minHeight: '80px', marginTop: '6px', padding: '8px' }} />
                  </label>
                  {message && <p style={{ color: 'crimson' }}>{message}</p>}
                  <button className="primary-btn" type="submit">
                    Confirm Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      ) : (
        <div className="appointments-list">
          {appointments.length === 0 ? (
            <div className="appointment-card">
              <div className="appointment-info">
                <h3>No scheduled appointments</h3>
                <p>No appointments are currently assigned to you.</p>
              </div>
            </div>
          ) : (
            appointments.map((appointment) => (
              <div className="appointment-card" key={appointment.appointmentId || appointment.id}>
                <div className="appointment-info">
                  <h3>{appointment.patientName}</h3>
                  <p>{appointment.hospital || 'Hospital'} • {appointment.appointmentDate} • {appointment.appointmentTime}</p>
                  <p>{appointment.doctorName} • {appointment.specialty}</p>
                  <p>Reason: {appointment.reason}</p>
                  <span className="appointment-type">{appointment.status}</span>
                </div>

                <div className="appointment-actions">
                  <button className="primary-btn" type="button" onClick={() => setSelectedAppointment(appointment)}>
                    View
                  </button>
                  <button className="secondary-btn" type="button" onClick={() => handleStatusChange(appointment.appointmentId || appointment.id, 'Accepted')}>
                    Accept
                  </button>
                  <button className="secondary-btn" type="button" onClick={() => handleStatusChange(appointment.appointmentId || appointment.id, 'Rejected')}>
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}

          {selectedAppointment && (
            <div className="appointment-card" style={{ marginTop: '12px' }}>
              <div className="appointment-info">
                <h3>Appointment Details</h3>
                <p><strong>Patient Name:</strong> {selectedAppointment.patientName}</p>
                <p><strong>Hospital:</strong> {selectedAppointment.hospital || 'N/A'}</p>
                <p><strong>Doctor Name:</strong> {selectedAppointment.doctorName}</p>
                <p><strong>Specialty:</strong> {selectedAppointment.specialty}</p>
                <p><strong>Date:</strong> {selectedAppointment.appointmentDate}</p>
                <p><strong>Time:</strong> {selectedAppointment.appointmentTime}</p>
                <p><strong>Reason:</strong> {selectedAppointment.reason}</p>
                <p><strong>Status:</strong> {selectedAppointment.status}</p>
              </div>
            </div>
          )}
        </div>
      )}

    </section>
  )
}

export default AppointmentsPage