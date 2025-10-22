import React, { useState } from "react";

type LandingPageProps = object

const LandingPage: React.FC<LandingPageProps> = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");

  const districts: string[] = [
    "Lucknow",
    "Kanpur Nagar",
    "Varanasi",
    "Gorakhpur",
    "Prayagraj",
    "Agra",
    "Meerut",
  ];

  const handleSubmit = (): void => {
    if (!selectedDistrict) {
      alert("Please select a district first!");
      return;
    }
    // Navigate to dashboard (to be implemented later)
    alert(`You selected: ${selectedDistrict}`);
  };

  const detectLocation = (): void => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos: GeolocationPosition) => {
          console.log("Latitude:", pos.coords.latitude);
          console.log("Longitude:", pos.coords.longitude);
          alert("Detected your location! (District lookup coming soon)");
        },
        (err: GeolocationPositionError) => {
          console.error(err);
          alert("Unable to detect your location. Please select manually.");
        }
      );
    } else {
      alert("Geolocation not supported on this device.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300 p-6">
      <div className="text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-blue-800 mb-4">
          MGNREGA District Dashboard
        </h1>
        <p className="text-lg text-gray-700 mb-8 max-w-lg mx-auto">
          Check how your district is performing in the MGNREGA scheme — simple,
          visual, and easy to understand.
        </p>

        <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm mx-auto">
          <label
            htmlFor="district-select"
            className="block text-gray-700 font-semibold mb-2 text-lg"
          >
            Select Your District
          </label>

          <select
            id="district-select"
            className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
          >
            <option value="">-- Choose District --</option>
            {districts.map((district, i) => (
              <option key={i} value={district}>
                {district}
              </option>
            ))}
          </select>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white font-semibold rounded-lg py-3 mb-3 hover:bg-blue-700 transition"
          >
            View District Performance
          </button>

          <button
            onClick={detectLocation}
            className="w-full bg-green-600 text-white font-semibold rounded-lg py-3 hover:bg-green-700 transition"
          >
            Detect My District 🌍
          </button>
        </div>
      </div>

      <footer className="mt-10 text-gray-700 text-sm">
        © 2025 MGNREGA Insight • Built for Citizens of India 🇮🇳
      </footer>
    </div>
  );
};

export default LandingPage;
