import { useMemo, useState } from "react";

const DOCTORS_BY_DEPT = {
  Cardiology: ["Dr. John Smith", "Dr. Maya Patel"],
  Dermatology: ["Dr. Emily Jane", "Dr. Kevin Lee"],
  Pediatrics: ["Dr. Sofia Garcia", "Dr. Ethan Brown"]
};

const BookAppointment = () => {
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);

  const doctors = useMemo(() => {
    if (!department) return [];
    return DOCTORS_BY_DEPT[department] || [];
  }, [department]);

  const canConfirm = department && doctor && date && time;

  const handleConfirm = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: "560px" }}>
        <h1 style={{ margin: 0, fontSize: "30px" }}>Schedule Appointment</h1>
        <p style={{ marginTop: "8px", color: "#475569" }}>
          Select department, provider, date and time
        </p>

        <div
          style={{
            background: "#fff",
            borderRadius: "14px",
            padding: "22px",
            boxShadow: "0 10px 22px rgba(0,0,0,0.10)",
            marginTop: "18px"
          }}
        >
          {!success ? (
            <form onSubmit={handleConfirm}>
              <label style={{ fontWeight: 600 }}>Department</label>
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setDoctor("");
                  setSuccess(false);
                }}
                required
              >
                <option value="">Select Department</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Pediatrics">Pediatrics</option>
              </select>

              <label style={{ fontWeight: 600, display: "block", marginTop: "14px" }}>
                Provider
              </label>
              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                required
                disabled={!department}
              >
                <option value="">
                  {department ? "Select Doctor" : "Select Department first"}
                </option>
                {doctors.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <label style={{ fontWeight: 600, display: "block", marginTop: "14px" }}>
                Date
              </label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

              <label style={{ fontWeight: 600, display: "block", marginTop: "14px" }}>
                Time
              </label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />

              <button
                type="submit"
                style={{
                  width: "100%",
                  marginTop: "18px",
                  opacity: canConfirm ? 1 : 0.6
                }}
                disabled={!canConfirm}
              >
                Confirm Appointment
              </button>
            </form>
          ) : (
            <div>
              <h2 style={{ marginTop: 0, color: "#16a34a" }}>
                ✅ Appointment Scheduled
              </h2>
              <p style={{ marginTop: "10px" }}>
                <b>Department:</b> {department}
              </p>
              <p>
                <b>Provider:</b> {doctor}
              </p>
              <p>
                <b>Date:</b> {date}
              </p>
              <p>
                <b>Time:</b> {time}
              </p>
              <button
                style={{ marginTop: "14px" }}
                onClick={() => {
                  setDepartment("");
                  setDoctor("");
                  setDate("");
                  setTime("");
                  setSuccess(false);
                }}
              >
                Schedule Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
