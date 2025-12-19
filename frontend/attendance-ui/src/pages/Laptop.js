import api from "../services/api";
import { useState } from "react";

export default function Laptop() {
  const [serial, setSerial] = useState("");

  const submit = async () => {
    await api.post(
      "/api/method/attendance_security.api.attendance.laptop_log",
      {
        action: "Issued",
        serial_no: serial,
        reason: "WFH",
        condition: "Good"
      }
    );
    alert("Laptop logged");
  };

  return (
    <>
      <input placeholder="Serial No" onChange={e => setSerial(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </>
  );
}
