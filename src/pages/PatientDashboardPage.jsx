import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cancelAppointment, fetchAppointments, subscribeToAppointmentUpdates } from "../services/appointmentService";
import { fetchMedicalRecords } from "../services/recordService";

const PatientDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);

  const refreshAppointments = async () => {
    if (!user) return;

    const [patientAppointments, patientRecords] = await Promise.all([
      fetchAppointments(user.uid, "patient"),
      fetchMedicalRecords(user.uid),
    ]);

    setAppointments(patientAppointments);
    setRecords(patientRecords);
  };

  useEffect(() => {
    refreshAppointments();

    const unsubscribe = subscribeToAppointmentUpdates(() => {
      refreshAppointments();
    });

    return unsubscribe;
  }, [user]);

  const upcoming = appointments.filter(
    (appointment) => appointment.status !== "Completed" && appointment.status !== "Rejected"
  );

  const handleCancel = async (appointmentId) => {
    await cancelAppointment(appointmentId);
    await refreshAppointments();
  };

  const handleViewAppointment = (appointment) => {
    navigate('/appointments', { state: { doctor: { name: appointment.doctorName, specialty: appointment.specialty, id: appointment.doctorId } } })
  };

  return (
    <section className="patient-dashboard">

      {/* Header */}

      <div className="dashboard-header">

        <div>
          <h1>Patient Dashboard</h1>
          <p>
            Stay on top of your appointments, medical records, and healthcare
            services from one secure dashboard.
          </p>
        </div>

        <button className="primary-btn" onClick={() => navigate('/doctors')}>
          Book Appointment
        </button>

      </div>

      {/* Statistics */}

      <div className="dashboard-stats">

        <div className="stat-card">
          <h2>{appointments.length}</h2>
          <p>Total Appointments</p>
        </div>

        <div className="stat-card">
          <h2>{upcoming.length}</h2>
          <p>Upcoming Visits</p>
        </div>

        <div className="stat-card">
          <h2>{records.length}</h2>
          <p>Medical Records</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Care Support</p>
        </div>

      </div>

      {/* Main Content */}

      <div className="dashboard-content">

        {/* Upcoming Appointments */}

        <div className="dashboard-card">

          <div className="card-header">
            <h2>Upcoming Appointments</h2>
            <button>View All</button>
          </div>

          {appointments.length === 0 ? (
            <div className="empty-state">
              <p>No appointments scheduled.</p>
            </div>
          ) : (
            appointments.slice(0, 4).map((appointment) => (
              <div className="appointment-row" key={appointment.appointmentId || appointment.id}>

                <div>
                  <h4>{appointment.reason || "General Consultation"}</h4>

                  <p>
                    {appointment.doctorName} • {appointment.hospital || 'Hospital'} • {appointment.appointmentDate || appointment.date} • {appointment.appointmentTime || appointment.time}
                  </p>
                </div>

                <div className="appointment-actions">
                  <button className="secondary-btn" onClick={() => handleViewAppointment(appointment)}>
                    View
                  </button>
                  {appointment.status === "Pending" && (
                    <button className="secondary-btn" onClick={() => handleCancel(appointment.appointmentId || appointment.id)}>
                      Cancel
                    </button>
                  )}
                  <span className={`status ${appointment.status?.toLowerCase()}`}>
                    {appointment.status}
                  </span>
                </div>

              </div>
            ))
          )}

        </div>

        {/* Healthcare Information */}

        <div className="dashboard-card">

          <div className="card-header">
            <h2>Your Health, Our Priority</h2>
          </div>

          <div className="empty-state">
            <p style={{ lineHeight: '1.6' }}>
              Our team is available 24/7 to help you manage appointments, access your healthcare information, and stay connected with trusted medical professionals. MediConnect is committed to providing secure, convenient, and patient-centered healthcare.
            </p>
          </div>

        </div>

      </div>

      {/* Quick Actions */}

      <div className="quick-actions">

        <button className="action-card">
          📅
          <h3>Appointments</h3>
          <p>Schedule or manage visits</p>
        </button>

        <button className="action-card">
          🩺
          <h3>Find Doctors</h3>
          <p>Search healthcare specialists</p>
        </button>

        <button className="action-card">
          📄
          <h3>Medical Records</h3>
          <p>Access health reports securely</p>
        </button>

        <button className="action-card">
          💬
          <h3>Support</h3>
          <p>Get help when you need it</p>
        </button>

      </div>

    </section>
  );
};

export default PatientDashboardPage;