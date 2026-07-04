import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAppointments, subscribeToAppointmentUpdates, updateAppointmentStatus } from "../services/appointmentService";

const DoctorDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  const refreshAppointments = async () => {
    if (!user) return;

    const doctorAppointments = await fetchAppointments(user.uid, "doctor");
    setAppointments(doctorAppointments);
  };

  useEffect(() => {
    refreshAppointments();

    const unsubscribe = subscribeToAppointmentUpdates(() => {
      refreshAppointments();
    });

    return unsubscribe;
  }, [user]);

  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  );

  const acceptedAppointments = appointments.filter(
    (appointment) => appointment.status === "Accepted"
  );

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  );

  const handleStatusChange = async (appointmentId, status) => {
    await updateAppointmentStatus(appointmentId, status);
    await refreshAppointments();
  };

  return (
    <section className="doctor-dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Doctor Dashboard</h1>
          <p>
            Monitor appointments, patient visits, and healthcare activities
            from one place.
          </p>
        </div>

        <button className="primary-btn" onClick={() => navigate('/appointments')}>
          View Schedule
        </button>
      </div>

      {/* Statistics */}

      <div className="dashboard-stats">

        <div className="stat-card">
          <h2>{appointments.length}</h2>
          <p>Today's Appointments</p>
        </div>

        <div className="stat-card">
          <h2>{pendingAppointments.length}</h2>
          <p>Pending Appointments</p>
        </div>

        <div className="stat-card">
          <h2>{acceptedAppointments.length}</h2>
          <p>Accepted Appointments</p>
        </div>

        <div className="stat-card">
          <h2>{completedAppointments.length}</h2>
          <p>Completed Appointments</p>
        </div>

      </div>

      {/* Main Content */}

      <div className="dashboard-content">

        {/* Upcoming Appointments */}

        <div className="dashboard-card">

          <div className="card-header">
            <h2>Upcoming Appointments</h2>
            <button onClick={() => navigate('/appointments')}>View All</button>
          </div>

          {appointments.length === 0 ? (
            <div className="empty-state">
              <p>No appointments scheduled.</p>
            </div>
          ) : (
            appointments.slice(0, 5).map((appointment) => (
              <div className="appointment-row" key={appointment.appointmentId || appointment.id}>

                <div>
                  <h4>{appointment.reason || "General Consultation"}</h4>
                  <p>
                    {appointment.patientName} • {appointment.hospital || 'Hospital'} • {appointment.appointmentDate || appointment.date} • {appointment.appointmentTime || appointment.time}
                  </p>
                </div>

                <div className="appointment-actions">
                  {appointment.status === "Pending" && (
                    <>
                      <button className="primary-btn" onClick={() => handleStatusChange(appointment.appointmentId || appointment.id, "Accepted")}>Accept</button>
                      <button className="secondary-btn" onClick={() => handleStatusChange(appointment.appointmentId || appointment.id, "Rejected")}>Reject</button>
                    </>
                  )}
                  {appointment.status === "Accepted" && (
                    <button className="primary-btn" onClick={() => handleStatusChange(appointment.appointmentId || appointment.id, "Completed")}>Complete</button>
                  )}
                  <span className={`status ${appointment.status?.toLowerCase()}`}>
                    {appointment.status}
                  </span>
                </div>

              </div>
            ))
          )}

        </div>

        {/* Quick Actions */}

        <div className="dashboard-card">

          <h2>Quick Actions</h2>

          <div className="quick-actions">

            <button className="action-card">
              📅
              <span>Appointments</span>
            </button>

            <button className="action-card">
              📁
              <span>Medical Records</span>
            </button>

            <button className="action-card">
              💬
              <span>Messages</span>
            </button>

            <button className="action-card">
              📊
              <span>Reports</span>
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default DoctorDashboardPage;