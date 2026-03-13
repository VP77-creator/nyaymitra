import React, { useState, useEffect } from "react";

const SPECIALIZATIONS = [
  "Labor Law",
  "Tenant Rights",
  "Consumer Protection",
  "Criminal Law",
  "Family Law",
  "Property Law",
  "Contract Law",
  "Women's Rights",
  "Senior Citizen Rights"
];

function LawyerMarketplace() {
  const [activeTab, setActiveTab] = useState("browse");
  const [lawyers, setLawyers] = useState([]);
  const [filteredLawyers, setFilteredLawyers] = useState([]);
  const [searchFilters, setSearchFilters] = useState({
    specialization: "",
    maxRate: 2000,
    minRating: 0
  });
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    duration: 30,
    description: ""
  });
  const [userBookings, setUserBookings] = useState([]);

  // Color scheme
  const colors = {
    gold: "#B8860B",
    goldDark: "#8B6914",
    goldPale: "#FFE4B5",
    darkText: "#1a1400",
    lightText: "#7a6a00",
    white: "#FFFDF0"
  };

  // Load lawyers on mount
  useEffect(() => {
    loadLawyers();
    loadUserBookings();
  }, []);

  // Filter lawyers when search changes
  useEffect(() => {
    let filtered = lawyers;

    if (searchFilters.specialization) {
      filtered = filtered.filter(l =>
        l.specializations.includes(searchFilters.specialization)
      );
    }

    filtered = filtered.filter(l =>
      l.hourlyRate <= searchFilters.maxRate &&
      l.rating >= searchFilters.minRating
    );

    setFilteredLawyers(filtered);
  }, [searchFilters, lawyers]);

  const loadLawyers = () => {
    const savedLawyers = localStorage.getItem("nyay_lawyers");
    if (savedLawyers) {
      setLawyers(JSON.parse(savedLawyers));
    } else {
      // Sample lawyers data
      const sampleLawyers = [
        {
          id: 1,
          name: "Advocate Rajesh Kumar",
          email: "rajesh@lawfirm.in",
          phone: "9876543210",
          experience: 12,
          specializations: ["Labor Law", "Contract Law"],
          hourlyRate: 1500,
          rating: 4.8,
          reviews: 24,
          bio: "Specializing in labor disputes with 12 years of experience"
        },
        {
          id: 2,
          name: "Advocate Priya Sharma",
          email: "priya@legalhub.in",
          phone: "9876543211",
          experience: 8,
          specializations: ["Tenant Rights", "Property Law"],
          hourlyRate: 1200,
          rating: 4.6,
          reviews: 18,
          bio: "Expert in property and tenant rights matters"
        },
        {
          id: 3,
          name: "Advocate Arjun Patel",
          email: "arjun@legalsolutions.in",
          phone: "9876543212",
          experience: 15,
          specializations: ["Criminal Law", "Women's Rights"],
          hourlyRate: 1800,
          rating: 4.9,
          reviews: 32,
          bio: "15 years of criminal law expertise"
        },
        {
          id: 4,
          name: "Advocate Meera Desai",
          email: "meera@lawhelp.in",
          phone: "9876543213",
          experience: 10,
          specializations: ["Family Law", "Consumer Protection"],
          hourlyRate: 1300,
          rating: 4.7,
          reviews: 21,
          bio: "Compassionate lawyer for family matters"
        },
        {
          id: 5,
          name: "Advocate Vikram Singh",
          email: "vikram@legaltrust.in",
          phone: "9876543214",
          experience: 9,
          specializations: ["Contract Law", "Senior Citizen Rights"],
          hourlyRate: 1100,
          rating: 4.5,
          reviews: 15,
          bio: "Specializes in contracts and senior citizen protection"
        }
      ];
      setLawyers(sampleLawyers);
      localStorage.setItem("nyay_lawyers", JSON.stringify(sampleLawyers));
    }
  };

  const loadUserBookings = () => {
    const saved = localStorage.getItem("nyay_user_bookings");
    if (saved) {
      setUserBookings(JSON.parse(saved));
    }
  };

  const handleBooking = () => {
    if (!bookingData.date || !bookingData.time) {
      alert("Please fill in all booking details");
      return;
    }

    const totalCost = selectedLawyer.hourlyRate * (bookingData.duration / 60);

    const newBooking = {
      id: Date.now(),
      lawyerId: selectedLawyer.id,
      lawyerName: selectedLawyer.name,
      date: bookingData.date,
      time: bookingData.time,
      duration: bookingData.duration,
      description: bookingData.description,
      status: "pending",
      totalCost: Math.round(totalCost),
      createdAt: new Date().toISOString()
    };

    const updated = [...userBookings, newBooking];
    setUserBookings(updated);
    localStorage.setItem("nyay_user_bookings", JSON.stringify(updated));

    setShowBookingModal(false);
    setBookingData({ date: "", time: "", duration: 30, description: "" });
    alert("Booking request sent!");
  };

  const cancelBooking = (bookingId) => {
    const updated = userBookings.filter(b => b.id !== bookingId);
    setUserBookings(updated);
    localStorage.setItem("nyay_user_bookings", JSON.stringify(updated));
    alert("Booking cancelled");
  };

  return (
    <div style={{ backgroundColor: colors.white, minHeight: "100vh", padding: "20px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ color: colors.darkText, fontSize: "32px", margin: "0 0 10px 0" }}>
          ⚖️ Lawyer Marketplace
        </h1>
        <p style={{ color: colors.lightText, fontSize: "14px" }}>
          Connect with verified lawyers for your legal issues
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex",
        gap: "10px",
        marginBottom: "30px",
        justifyContent: "center",
        flexWrap: "wrap"
      }}>
        {[
          { id: "browse", label: "🔍 Browse Lawyers" },
          { id: "mybookings", label: "📅 My Bookings" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "2px solid " + (activeTab === tab.id ? colors.gold : colors.goldPale),
              backgroundColor: activeTab === tab.id ? colors.gold : "transparent",
              color: colors.darkText,
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* BROWSE LAWYERS TAB */}
      {activeTab === "browse" && (
        <div>
          {/* Filters */}
          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(184,134,11,0.1)"
          }}>
            <h3 style={{ color: colors.darkText, margin: "0 0 15px 0" }}>Filters</h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "15px" }}>
              {/* Specialization Filter */}
              <div>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: colors.darkText }}>
                  Specialization
                </label>
                <select
                  value={searchFilters.specialization}
                  onChange={(e) => setSearchFilters({ ...searchFilters, specialization: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid " + colors.goldPale,
                    fontSize: "14px"
                  }}
                >
                  <option value="">All Specializations</option>
                  {SPECIALIZATIONS.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: colors.darkText }}>
                  Max Hourly Rate: ₹{searchFilters.maxRate}
                </label>
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={searchFilters.maxRate}
                  onChange={(e) => setSearchFilters({ ...searchFilters, maxRate: parseInt(e.target.value) })}
                  style={{ width: "100%", cursor: "pointer" }}
                />
              </div>

              {/* Rating Filter */}
              <div>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: colors.darkText }}>
                  Min Rating: {searchFilters.minRating.toFixed(1)}⭐
                </label>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={searchFilters.minRating}
                  onChange={(e) => setSearchFilters({ ...searchFilters, minRating: parseFloat(e.target.value) })}
                  style={{ width: "100%", cursor: "pointer" }}
                />
              </div>
            </div>
          </div>

          {/* Lawyer Cards Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px"
          }}>
            {filteredLawyers.length === 0 ? (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#999" }}>
                <p>No lawyers found. Try adjusting your filters.</p>
              </div>
            ) : (
              filteredLawyers.map(lawyer => (
                <div key={lawyer.id} style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(184,134,11,0.15)",
                  border: "1px solid " + colors.goldPale
                }}>
                  {/* Profile */}
                  <div style={{ marginBottom: "15px" }}>
                    <h4 style={{ margin: "0 0 5px 0", color: colors.darkText }}>
                      ⚖️ {lawyer.name}
                    </h4>
                    <p style={{ margin: "0", fontSize: "12px", color: "#999" }}>
                      {lawyer.experience} years experience
                    </p>
                  </div>

                  {/* Rating */}
                  <div style={{ marginBottom: "15px" }}>
                    <span style={{ color: colors.gold, fontWeight: "700", fontSize: "16px" }}>
                      {lawyer.rating}⭐
                    </span>
                    <span style={{ color: "#999", fontSize: "12px", marginLeft: "5px" }}>
                      ({lawyer.reviews} reviews)
                    </span>
                  </div>

                  {/* Bio */}
                  <p style={{
                    margin: "0 0 15px 0",
                    fontSize: "13px",
                    color: "#666",
                    lineHeight: "1.4"
                  }}>
                    {lawyer.bio}
                  </p>

                  {/* Specializations */}
                  <div style={{ marginBottom: "15px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                      {lawyer.specializations.map(spec => (
                        <span key={spec} style={{
                          backgroundColor: colors.goldPale,
                          color: colors.darkText,
                          padding: "4px 10px",
                          borderRadius: "12px",
                          fontSize: "11px",
                          fontWeight: "600"
                        }}>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Rate and CTA */}
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "15px",
                    borderTop: "1px solid " + colors.goldPale
                  }}>
                    <div>
                      <p style={{ margin: "0", fontSize: "12px", color: "#999" }}>Hourly Rate</p>
                      <p style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: colors.gold }}>
                        ₹{lawyer.hourlyRate}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedLawyer(lawyer);
                        setShowBookingModal(true);
                      }}
                      style={{
                        padding: "10px 20px",
                        backgroundColor: colors.gold,
                        color: colors.darkText,
                        border: "none",
                        borderRadius: "8px",
                        fontWeight: "600",
                        cursor: "pointer",
                        fontSize: "13px"
                      }}
                    >
                      📅 Book Now
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MY BOOKINGS TAB */}
      {activeTab === "mybookings" && (
        <div>
          {userBookings.length === 0 ? (
            <div style={{
              backgroundColor: "white",
              padding: "40px",
              borderRadius: "12px",
              textAlign: "center",
              color: "#999"
            }}>
              <p style={{ fontSize: "16px", margin: "0" }}>No bookings yet</p>
              <p style={{ fontSize: "13px", margin: "10px 0 0 0" }}>Browse lawyers and book a consultation</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {userBookings.map(booking => (
                <div key={booking.id} style={{
                  backgroundColor: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(184,134,11,0.15)",
                  border: "2px solid " + (booking.status === "confirmed" ? colors.gold : colors.goldPale)
                }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "20px" }}>
                    <div>
                      <h4 style={{ margin: "0 0 10px 0", color: colors.darkText }}>
                        📅 {booking.lawyerName}
                      </h4>
                      <p style={{ margin: "0 0 5px 0", fontSize: "13px", color: "#666" }}>
                        <strong>Date:</strong> {booking.date}
                      </p>
                      <p style={{ margin: "0 0 5px 0", fontSize: "13px", color: "#666" }}>
                        <strong>Time:</strong> {booking.time}
                      </p>
                      <p style={{ margin: "0 0 5px 0", fontSize: "13px", color: "#666" }}>
                        <strong>Duration:</strong> {booking.duration} minutes
                      </p>
                      <p style={{ margin: "0 0 5px 0", fontSize: "13px", color: "#666" }}>
                        <strong>Status:</strong> <span style={{
                          backgroundColor: booking.status === "confirmed" ? "#D4AF37" : colors.goldPale,
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontSize: "11px",
                          fontWeight: "600",
                          color: colors.darkText
                        }}>
                          {booking.status}
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => cancelBooking(booking.id)}
                      style={{
                        padding: "10px 15px",
                        backgroundColor: "#ff6b6b",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontWeight: "600",
                        cursor: "pointer",
                        fontSize: "13px",
                        height: "fit-content"
                      }}
                    >
                      ❌ Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedLawyer && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "12px",
            maxWidth: "500px",
            width: "90%",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
          }}>
            <h2 style={{ color: colors.darkText, margin: "0 0 20px 0" }}>
              📅 Book with {selectedLawyer.name}
            </h2>

            <div style={{ display: "grid", gap: "15px", marginBottom: "20px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "600", color: colors.darkText }}>
                  Date
                </label>
                <input
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid " + colors.goldPale,
                    fontSize: "14px",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "600", color: colors.darkText }}>
                  Time
                </label>
                <input
                  type="time"
                  value={bookingData.time}
                  onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid " + colors.goldPale,
                    fontSize: "14px",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "600", color: colors.darkText }}>
                  Duration (minutes): {bookingData.duration}
                </label>
                <select
                  value={bookingData.duration}
                  onChange={(e) => setBookingData({ ...bookingData, duration: parseInt(e.target.value) })}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid " + colors.goldPale,
                    fontSize: "14px",
                    boxSizing: "border-box"
                  }}
                >
                  <option value="30">30 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="90">90 minutes</option>
                  <option value="120">2 hours</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "5px", fontWeight: "600", color: colors.darkText }}>
                  Description (optional)
                </label>
                <textarea
                  value={bookingData.description}
                  onChange={(e) => setBookingData({ ...bookingData, description: e.target.value })}
                  placeholder="Briefly describe your legal issue"
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid " + colors.goldPale,
                    fontSize: "14px",
                    minHeight: "80px",
                    fontFamily: "inherit",
                    boxSizing: "border-box"
                  }}
                />
              </div>
            </div>

            {/* Cost Summary */}
            <div style={{
              backgroundColor: colors.goldPale,
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px"
            }}>
              <p style={{ margin: "0 0 10px 0", fontSize: "13px", color: colors.darkText }}>
                <strong>Cost Estimate:</strong>
              </p>
              <p style={{ margin: "0", fontSize: "18px", fontWeight: "700", color: colors.gold }}>
                ₹{(selectedLawyer.hourlyRate / 60) * bookingData.duration}
              </p>
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={handleBooking}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: colors.gold,
                  color: colors.darkText,
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                ✅ Confirm Booking
              </button>
              <button
                onClick={() => setShowBookingModal(false)}
                style={{
                  flex: 1,
                  padding: "12px",
                  backgroundColor: "#f0f0f0",
                  color: colors.darkText,
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                ❌ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LawyerMarketplace;
