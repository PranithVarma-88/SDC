import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function DonorRegistration() {
  const [donor, setDonor] = useState({
    name: "",
    email: "",
    age: "",
    bloodGroup: "",
    location: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setDonor({ ...donor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: donor.name,
      email: donor.email,
      age: parseInt(donor.age, 10),
      blood_group: donor.bloodGroup,
      location: donor.location,
    };

    api.registerDonor(payload)
      .then(() => {
        alert("Donor Registered Successfully!");
        // notify other pages to refresh
        window.dispatchEvent(new Event("dataUpdated"));
        // optional: navigate to dashboard
        if (navigate) navigate("/dashboard");
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to register donor: " + (err.response?.data?.error || err.message));
      });
  };

  return (
    <div className="form-card">
      <h2>Add Donor</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Name</label>
          <input name="name" placeholder="Name" onChange={handleChange} />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input name="email" placeholder="Email" onChange={handleChange} type="email" />
        </div>
        <div className="form-row inline">
          <div style={{flex:1}}>
            <label>Age</label>
            <input name="age" placeholder="Age" onChange={handleChange} type="number" min="0" />
          </div>
          <div style={{flex:1}}>
            <label>Blood Group</label>
            <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />
          </div>
          <div style={{flex:1}}>
            <label>Location</label>
            <input name="location" placeholder="Location" onChange={handleChange} />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Register</button>
        </div>
      </form>
    </div>
  );
}


export default DonorRegistration;
