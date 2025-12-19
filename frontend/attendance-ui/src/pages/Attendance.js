import api from "../services/api";

export default function Attendance() {
  const mark = async (mode) => {
    const res = await api.post(
      "/api/method/attendance_security.api.attendance.mark_attendance",
      { work_mode: mode }
    );
    alert(res.data.message);
  };

  return (
    <>
      <h2>Attendance</h2>
      <button onClick={() => mark("Office")}>Office</button>
      <button onClick={() => mark("WFH")}>WFH</button>
    </>
  );
}
