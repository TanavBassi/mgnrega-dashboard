import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage: React.FC = () => {
  const [district, setDistrict] = useState<string>("");
  const navigate = useNavigate();
  const districts = ["Lucknow", "Kanpur Nagar", "Varanasi", "Gorakhpur"];

  const detectDistrict = () => {
    // Simple geolocation example (bonus feature)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        console.log(position.coords); 
        // Map lat/lng to district logic here
        alert("District detection coming soon!");
      });
    } else {
      alert("Geolocation not supported.");
    }
  };

  return (
    <div className="landing-container">
      <h1>MGNREGA District Dashboard</h1>
      <p>Check how your district is performing in the MGNREGA scheme — simple, visual, and easy to understand.</p>

      <div className="select-district">
        <select value={district} onChange={(e) => setDistrict(e.target.value)}>
          <option value="">-- Choose District --</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <div className="buttons">
          <button
            onClick={() => {
              if (district) navigate(`/dashboard/${district}`);
            }}
          >
            View District Performance
          </button>
          <button onClick={detectDistrict}>Detect My District 🌎</button>
        </div>
      </div>

      <footer>
        © 2025 MGNREGA Insight • Built for Citizens of India
      </footer>
    </div>
  );
};

export default LandingPage;
