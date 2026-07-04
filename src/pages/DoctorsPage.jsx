import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DoctorsPage = () => {
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState([
    {
      id: 'general-medicine',
      name: 'Dr. Maya Chen',
      icon: '👨‍⚕️',
      specialty: 'General Medicine',
      description: 'Experienced physicians providing routine check-ups, preventive care, and diagnosis.',
      rating: '4.9',
      availability: 'Available Today',
    },
    {
      id: 'cardiology',
      name: 'Dr. Anil Sharma',
      icon: '❤️',
      specialty: 'Cardiology',
      description: 'Specialized heart care, consultations, and follow-up treatment plans.',
      rating: '4.8',
      availability: 'Video Consultation',
    },
    {
      id: 'orthopedics',
      name: 'Dr. Priya Verma',
      icon: '🦴',
      specialty: 'Orthopedics',
      description: 'Bone, joint, and muscle care with comprehensive treatment options.',
      rating: '4.9',
      availability: 'Available Tomorrow',
    },
    {
      id: 'pediatrics',
      name: 'Dr. Rahul Gupta',
      icon: '👶',
      specialty: 'Pediatrics',
      description: 'Compassionate healthcare services dedicated to children and adolescents.',
      rating: '4.9',
      availability: 'Accepting Appointments',
    },
  ])
  const [bookingState, setBookingState] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties')
  const filteredDoctors = doctors.filter((doctor) => {
    const normalizedSearch = searchTerm.trim().toLowerCase()
    const specialtyMatched =
      selectedSpecialty === 'All Specialties' ||
      doctor.specialty === selectedSpecialty

    if (!specialtyMatched) return false

    if (!normalizedSearch) return true
    return (
      doctor.specialty.toLowerCase().includes(normalizedSearch) ||
      doctor.name.toLowerCase().includes(normalizedSearch) ||
      doctor.id.toLowerCase().includes(normalizedSearch)
    )
  })
    const handleBookAppointment = (doctor) => {
    setBookingState(doctor.id)
    navigate('/appointments', { state: { doctor: { id: doctor.id, name: doctor.name, specialty: doctor.specialty, hospital: doctor.hospital } } })
  }

  return (
    <section className="doctors-page">

      {/* Header */}
      <div className="page-header">
        <h1>Find a Doctor</h1>
        <p>
          Discover experienced healthcare professionals and book an
          appointment with the right specialist.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="search-section">

        <input
          type="text"
          placeholder="Search by specialty or doctor's name..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value)}
        >
          <option>All Specialties</option>
          <option>General Medicine</option>
          <option>Cardiology</option>
          <option>Dermatology</option>
          <option>Pediatrics</option>
          <option>Orthopedics</option>
        </select>

      </div>

      {/* Doctor Cards */}

      <div className="doctor-grid">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="doctor-card">
            <div className="doctor-avatar">{doctor.icon}</div>

            <h3>{doctor.specialty}</h3>

            <p>{doctor.description}</p>

            <div className="doctor-details">
              <span>⭐ {doctor.rating}</span>
              <span>{doctor.availability}</span>
            </div>

            <button
              type="button"
              className="book-btn"
              onClick={() => handleBookAppointment(doctor)}
              disabled={bookingState === doctor.id}
            >
              {bookingState === doctor.id ? 'Booking...' : 'Book Appointment'}
            </button>
          </div>
        ))}
      </div>

    </section>
  );
};

export default DoctorsPage;