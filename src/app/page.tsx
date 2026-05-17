"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const popularCities = [
  "Mumbai, India", "Delhi, India", "Bangalore, India", "Hyderabad, India",
  "Chennai, India", "Kolkata, India", "Pune, India", "Ahmedabad, India",
  "New York, USA", "Los Angeles, USA", "London, UK", "Toronto, Canada",
  "Sydney, Australia", "Dubai, UAE", "Singapore", "Paris, France",
  "Tokyo, Japan", "Berlin, Germany", "Amsterdam, Netherlands"
];

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    budget: "",
    currency: "INR",
    currentCity: "",
    nights: "1",
    terrain: "",
    activities: "",
    travelMode: "",
    travelTime: "",
    scope: "Local",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to generate itinerary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <nav style={{
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "1rem 2rem",
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.5)"
      }} className="animate-fade-in">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <h1 className="gradient-text" style={{ fontSize: "2rem", margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.5)", lineHeight: 1 }}>
              DestinAI
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1rem", margin: 0, fontWeight: 500, borderLeft: "1px solid rgba(255,255,255,0.2)", paddingLeft: "1.5rem", height: "100%" }}>
              Your intelligent holiday planner 🌴
            </p>
          </div>
        </div>
      </nav>

      <main className="container" style={{ flex: 1, padding: "3rem 1rem", display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>

        {!result ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel"
            style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto", width: "100%" }}
          >
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="input-group">
                  <label className="input-label">💰 Budget</label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <select
                      name="currency"
                      className="input-field"
                      style={{ width: "35%", padding: "0.85rem 0.5rem" }}
                      value={formData.currency}
                      onChange={handleChange}
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                    </select>
                    <input
                      required
                      type="number"
                      name="budget"
                      className="input-field"
                      style={{ width: "65%" }}
                      placeholder={formData.currency === "INR" ? "e.g. 50000" : "e.g. 1500"}
                      value={formData.budget}
                      onChange={handleChange}
                      min="1"
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">🌍 Scope</label>
                  <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <input
                        type="radio"
                        name="scope"
                        value="Local"
                        checked={formData.scope === "Local"}
                        onChange={handleChange}
                      />
                      Local
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <input
                        type="radio"
                        name="scope"
                        value="International"
                        checked={formData.scope === "International"}
                        onChange={handleChange}
                      />
                      International
                    </label>
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label">📍 Current City</label>
                  <input
                    required
                    list="cities"
                    name="currentCity"
                    className="input-field"
                    placeholder="Type or select a city..."
                    value={formData.currentCity}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                  <datalist id="cities">
                    {popularCities.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                </div>

                <div className="input-group">
                  <label className="input-label">🌙 Duration (Nights)</label>
                  <select required name="nights" className="input-field" value={formData.nights} onChange={handleChange}>
                    <option value="1">1 Night</option>
                    <option value="2">2 Nights</option>
                    <option value="3">3 Nights</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">⛰️ Terrain</label>
                  <select required name="terrain" className="input-field" value={formData.terrain} onChange={handleChange}>
                    <option value="" disabled>Select Terrain</option>
                    <option value="Hilly">Hilly / Mountains</option>
                    <option value="Beach">Beach / Coastal</option>
                    <option value="Tropical">Tropical / Forest</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">🏄‍♂️ Activity Level</label>
                  <select required name="activities" className="input-field" value={formData.activities} onChange={handleChange}>
                    <option value="" disabled>Select Activity Level</option>
                    <option value="Low">Low (Relaxing)</option>
                    <option value="Medium">Medium (Balanced)</option>
                    <option value="High">High (Action-packed)</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">✈️ Preferred Travel Mode</label>
                  <select required name="travelMode" className="input-field" value={formData.travelMode} onChange={handleChange}>
                    <option value="" disabled>Select Mode</option>
                    <option value="Air">Air</option>
                    <option value="Train">Train</option>
                    <option value="Car">Car</option>
                    <option value="Bike">Bike</option>
                  </select>
                </div>

                <div className="input-group" style={{ gridColumn: "span 2" }}>
                  <label className="input-label">⏳ Max Travel Time (Hours)</label>
                  <select required name="travelTime" className="input-field" value={formData.travelTime} onChange={handleChange}>
                    <option value="" disabled>Select Time</option>
                    <option value="1">1 Hour</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                    <option value="4">4 Hours</option>
                    <option value="5">5 Hours</option>
                    <option value="6+">6+ Hours</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: "1rem" }}>
                {loading ? "Discovering destinations... 🧭" : "Generate My Holiday ✨"}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem", width: "100%", maxWidth: "1000px", margin: "0 auto" }}
          >
            <div className="glass-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 2.5rem" }}>
              <h2 className="gradient-text" style={{ fontSize: "2rem", margin: 0, textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>Your Recommended Destinations</h2>
              <button className="btn-primary" style={{ width: "auto", padding: "0.75rem 1.5rem" }} onClick={() => setResult(null)}>
                Plan Another
              </button>
            </div>
            
            {result.places?.map((place: any, index: number) => {
              const sym = formData.currency === "INR" ? "₹" : "$";
              return (
              <div key={index} className="glass-panel" style={{ padding: "2.5rem" }}>
                <h3 style={{ fontSize: "1.8rem", marginBottom: "1rem", color: "var(--accent-primary)" }}>
                  {place.name}, {place.country}
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "1.1rem" }}>{place.description}</p>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
                  <div>
                    <h4 style={{ color: "white", marginBottom: "0.5rem", borderBottom: "1px solid var(--glass-border)", paddingBottom: "0.5rem" }}>Estimated Costs</h4>
                    <ul style={{ listStyle: "none", color: "var(--text-secondary)", lineHeight: "1.8" }}>
                      <li><strong>Travel:</strong> {sym}{place.costBreakdown.travel}</li>
                      <li><strong>Accommodation:</strong> {sym}{place.costBreakdown.accommodation}</li>
                      <li><strong>Food:</strong> {sym}{place.costBreakdown.food}</li>
                      <li><strong>Activities:</strong> {sym}{place.costBreakdown.activities}</li>
                      <li style={{ color: "white", marginTop: "0.5rem", fontWeight: "bold" }}>Total Estimated: {sym}{place.costBreakdown.total}</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 style={{ color: "white", marginBottom: "0.5rem", borderBottom: "1px solid var(--glass-border)", paddingBottom: "0.5rem" }}>Lightweight Itinerary</h4>
                    <ul style={{ listStyle: "none", color: "var(--text-secondary)", lineHeight: "1.8" }}>
                      {place.itinerary?.map((day: any, i: number) => (
                        <li key={i}><strong>Day {day.day}:</strong> {day.activity}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )})}
          </motion.div>
        )}
      </main>
    </div>
  );
}
