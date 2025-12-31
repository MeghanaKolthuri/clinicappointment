import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const DOCTORS_BY_DEPT = {
  "Primary Care": ["Dr. A. Williams", "Dr. K. Nooruddin"],
  Pediatrics: ["Dr. S. Garcia", "Dr. E. Brown"],
  Dental: ["Dr. J. Dennis", "Dr. M. Patel"]
};

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM"
];

const Schedule = () => {
  const navigate = useNavigate();

  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const doctors = useMemo(() => {
    if (!department) return [];
    return DOCTORS_BY_DEPT[department] || [];
  }, [department]);

  const canConfirm = department && doctor && date && slot;

  const confirm = (e) => {
    e.preventDefault();
    if (!canConfirm) return;
    setConfirmed(true);
  };

  return (
    <div style={{ padding: "34px 0" }}>
      <div className="container" style={{ maxWidth: "720px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: "22px" }}>Schedule Appointment</h2>
          <button className="secondary" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>

        <div className="card" style={{ marginTop: "18px" }}>
          {!confirmed ? (
            <form onSubmit={confirm}>
              <label style={{ fontWeight: 600 }}>Department</label>
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setDoctor("");
                  setSlot("");
                }}
                required
              >
                <option value="">Select Department</option>
                <option value="Primary Care">Primary Care</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Dental">Dental</option>
              </select>

              <label style={{ fontWeight: 600, marginTop: "14px", display: "block" }}>
                Provider
              </label>
              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                required
                disabled={!department}
              >
                <option value="">
                  {department ? "Select Doctor" : "Select department first"}
                </option>
                {doctors.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <label style={{ fontWeight: 600, marginTop: "14px", display: "block" }}>
                Date
              </label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

              <label style={{ fontWeight: 600, marginTop: "14px", display: "block" }}>
                Time Slot
              </label>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
                  gap: "10px",
                  marginTop: "10px"
                }}
              >
                {timeSlots.map((t) => {
                  const active = slot === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSlot(t)}
                      style={{
                        background: active ? "#1976d2" : "#eef2ff",
                        color: active ? "white" : "#1f2937",
                        border: "1px solid #cbd5e1"
                      }}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>

              <button className="primary" type="submit" disabled={!canConfirm} style={{ width: "100%", marginTop: "18px" }}>
                Confirm Appointment
              </button>
            </form>
          ) : (
            <div>
              <h2 style={{ color: "#16a34a" }}>✅ Appointment Scheduled</h2>
              <p style={{ marginTop: "12px" }}><b>Department:</b> {department}</p>
              <p><b>Provider:</b> {doctor}</p>
              <p><b>Date:</b> {date}</p>
              <p><b>Time:</b> {slot}</p>

              <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
                <button className="primary" onClick={() => navigate("/dashboard")}>
                  Done
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    setConfirmed(false);
                    setDepartment("");
                    setDoctor("");
                    setDate("");
                    setSlot("");
                  }}
                >
                  Schedule Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
