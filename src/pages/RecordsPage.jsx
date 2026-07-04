import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { fetchAppointments, subscribeToAppointmentUpdates, updateAppointmentStatus } from '../services/appointmentService'

const RecordsPage = () => {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [selectedFilter, setSelectedFilter] = useState('All Records')
  const [searchTerm, setSearchTerm] = useState('')

  const refreshAppointments = async () => {
    if (!user) return

    const role = user.role === 'doctor' ? 'doctor' : 'patient'
    const doctorAppointments = await fetchAppointments(user.uid, role)
    setAppointments(doctorAppointments)
  }

  useEffect(() => {
    refreshAppointments()

    const unsubscribe = subscribeToAppointmentUpdates(() => {
      refreshAppointments()
    })

    return unsubscribe
  }, [user])

  const handleStatusChange = async (appointmentId, status) => {
    await updateAppointmentStatus(appointmentId, status)
    await refreshAppointments()
  }

  const isDoctorView = user?.role === 'doctor'

  const visibleAppointments = appointments.filter((appointment) => {
    const matchesFilter =
      selectedFilter === 'All Records'
        ? true
        : ['Pending', 'Accepted', 'Completed'].includes(appointment.status)

    const searchValue = searchTerm.trim().toLowerCase()
    const searchableText = [
      appointment.patientName,
      appointment.doctorName,
      appointment.hospital,
      appointment.specialty,
      appointment.appointmentDate,
      appointment.appointmentTime,
      appointment.reason,
      appointment.status,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch = !searchValue || searchableText.includes(searchValue)

    return matchesFilter && matchesSearch
  })

  const pendingCount = appointments.filter((appointment) => appointment.status === 'Pending').length
  const acceptedCount = appointments.filter((appointment) => appointment.status === 'Accepted').length
  const completedCount = appointments.filter((appointment) => appointment.status === 'Completed').length

  return (
    <section className="records-page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Medical Records</h1>
          <p>
            Securely access your medical history, prescriptions, laboratory
            reports, and healthcare documents anytime.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="records-summary">

        <div className="summary-card">
          <h2>{appointments.length}</h2>
          <p>{isDoctorView ? 'Assigned Appointments' : 'Visit Summaries'}</p>
        </div>

        <div className="summary-card">
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>

        <div className="summary-card">
          <h2>{acceptedCount}</h2>
          <p>Accepted</p>
        </div>

        <div className="summary-card">
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>

      </div>

      {/* Search */}
      <div className="records-search">

        <input
          type="text"
          placeholder="Search medical records..."
          className="search-input"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          className="filter-select"
          value={selectedFilter}
          onChange={(event) => setSelectedFilter(event.target.value)}
        >
          <option>All Records</option>
          <option>Visit Summaries</option>
        </select>

      </div>

      {/* Records List */}
      <div className="records-list">
        {isDoctorView ? (
          <>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Patient Name</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Doctor Name</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Hospital</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Specialty</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Date</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Time</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Reason</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #ddd' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleAppointments.map((appointment) => (
                  <tr key={appointment.appointmentId}>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.patientName}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.doctorName}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.hospital || 'N/A'}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.specialty}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.appointmentDate}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.appointmentTime}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.reason}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>{appointment.status}</td>
                    <td style={{ padding: '8px', borderBottom: '1px solid #ddd' }}>
                      <button className="secondary-btn" onClick={() => setSelectedAppointment(appointment)}>View</button>
                      <button className="secondary-btn" onClick={() => handleStatusChange(appointment.appointmentId, 'Accepted')} style={{ marginLeft: '4px' }}>Accept</button>
                      <button className="secondary-btn" onClick={() => handleStatusChange(appointment.appointmentId, 'Rejected')} style={{ marginLeft: '4px' }}>Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {selectedAppointment && (
              <div style={{ marginTop: '12px', padding: '12px', border: '1px solid #ddd' }}>
                <h3>Appointment Details</h3>
                <p><strong>Patient Name:</strong> {selectedAppointment.patientName}</p>
                <p><strong>Patient Email:</strong> {selectedAppointment.patientEmail}</p>
                <p><strong>Doctor Name:</strong> {selectedAppointment.doctorName}</p>
                <p><strong>Hospital:</strong> {selectedAppointment.hospital || 'N/A'}</p>
                <p><strong>Specialty:</strong> {selectedAppointment.specialty}</p>
                <p><strong>Date:</strong> {selectedAppointment.appointmentDate}</p>
                <p><strong>Time:</strong> {selectedAppointment.appointmentTime}</p>
                <p><strong>Reason:</strong> {selectedAppointment.reason}</p>
                <p><strong>Status:</strong> {selectedAppointment.status}</p>
              </div>
            )}
          </>
        ) : (
          visibleAppointments.map((appointment) => (
            <div className="record-card" key={appointment.appointmentId}>
              <div className="record-icon">🩺</div>

              <div className="record-info">
                <h3>Visit Summary</h3>
                <p>
                  {appointment.doctorName} • {appointment.hospital || 'Hospital'} • {appointment.specialty} • {appointment.appointmentDate} • {appointment.appointmentTime}
                </p>
                <p>Status: {appointment.status}</p>
              </div>

              <button className="secondary-btn" onClick={() => setSelectedAppointment(appointment)}>
                View
              </button>
            </div>
          ))
        )}

        {selectedAppointment && !isDoctorView && (
          <div style={{ marginTop: '12px', padding: '12px', border: '1px solid #ddd' }}>
            <h3>Appointment Details</h3>
            <p><strong>Patient Name:</strong> {selectedAppointment.patientName}</p>
            <p><strong>Patient Email:</strong> {selectedAppointment.patientEmail}</p>
            <p><strong>Doctor Name:</strong> {selectedAppointment.doctorName}</p>
            <p><strong>Hospital:</strong> {selectedAppointment.hospital || 'N/A'}</p>
            <p><strong>Specialty:</strong> {selectedAppointment.specialty}</p>
            <p><strong>Date:</strong> {selectedAppointment.appointmentDate}</p>
            <p><strong>Time:</strong> {selectedAppointment.appointmentTime}</p>
            <p><strong>Reason:</strong> {selectedAppointment.reason}</p>
            <p><strong>Status:</strong> {selectedAppointment.status}</p>
          </div>
        )}
      </div>

    </section>
  )
}

export default RecordsPage