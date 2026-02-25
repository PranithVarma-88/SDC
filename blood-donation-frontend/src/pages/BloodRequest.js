import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function BloodRequest() {
  const [request, setRequest] = useState({
    hospital: "",
    bloodGroup: "",
    units: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setRequest({ ...request, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      hospital_name: request.hospital,
      blood_group: request.bloodGroup,
      units_required: request.units,
    };

    api.createBloodRequest(payload)
      .then(() => {
        alert("Blood Request Submitted!");
        window.dispatchEvent(new Event("dataUpdated"));
        if (navigate) navigate("/dashboard");
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit request: " + (err.response?.data?.error || err.message));
      });
  };

  return (
    <div className="form-card">
      <h2>Request Blood</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Patient Name</label>
          <input name="hospital" placeholder="Enter patient name" onChange={handleChange} />
        </div>

        <div className="form-row inline">
          <div style={{flex:1}}>
            <label>Blood Group Needed</label>
            <input name="bloodGroup" placeholder="Select Blood Group" onChange={handleChange} />
          </div>
          <div style={{flex:1}}>
            <label>Units Required</label>
            <input name="units" placeholder="Number of units needed" onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <label>Contact Number</label>
          <input name="contact" placeholder="Enter contact number" onChange={handleChange} />
        </div>

        <div className="form-row">
          <label>Notes</label>
          <textarea name="notes" placeholder="Optional message or special instructions." onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Submit Request</button>
        </div>
      </form>
    </div>
  );
}


export default BloodRequest;
