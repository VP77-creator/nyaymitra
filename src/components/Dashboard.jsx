import React, { useState, useEffect } from "react";
import { gold, goldDark, goldPale, goldBorder, darkBg, darkText } from "../utils/colors";

function Dashboard() {
  const [cases, setCases] = useState([]);
  const [docs, setDocs] = useState([]);
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(function() {
    var savedCases = JSON.parse(localStorage.getItem("nyaymitra_cases") || "[]");
    var savedDocs = JSON.parse(localStorage.getItem("nyaymitra_docs") || "[]");
    setCases(savedCases);
    setDocs(savedDocs);
  }, []);

  var deleteCase = function(id) {
    var updated = cases.filter(function(c) { return c.id !== id; });
    setCases(updated);
    localStorage.setItem("nyaymitra_cases", JSON.stringify(updated));
  };

  var deleteDoc = function(id) {
    var updated = docs.filter(function(d) { return d.id !== id; });
    setDocs(updated);
    localStorage.setItem("nyaymitra_docs", JSON.stringify(updated));
  };

  var caseTypes = {};
  cases.forEach(function(c) {
    caseTypes[c.type] = (caseTypes[c.type] || 0) + 1;
  });

  var COLORS = [gold, goldDark, "#D4A017", "#c8a800", "#a07800", "#8a6600"];

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "16px",
      boxShadow: "0 4px 24px rgba(184,134,11,0.15)",
      overflow: "hidden",
      border: "1px solid " + goldBorder
    }}>

      {/* Header */}
      <div style={{
        padding: "20px",
        background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
        color: "white"
      }}>
        <h2 style={{
          fontSize: "20px",
          fontWeight: "700",
          color: gold,
          marginBottom: "4px"
        }}>
          📊 My Legal Dashboard
        </h2>
        <p style={{ fontSize: "13px", color: "rgba(255,215,0,0.6)" }}>
          Track your cases, documents and legal journey
        </p>
      </div>

      {/* Stats Row */}
      <div style={{
        display: "flex",
        gap: "1px",
        backgroundColor: goldBorder
      }}>
        {[
          { label: "Total Cases", value: cases.length, icon: "⚖️" },
          { label: "Documents Generated", value: docs.length, icon: "📄" },
          { label: "Laws Accessed", value: Object.keys(caseTypes).length, icon: "📚" },
        ].map(function(stat) {
          return (
            <div key={stat.label} style={{
              flex: 1,
              backgroundColor: goldPale,
              padding: "16px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: "24px", marginBottom: "4px" }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: "26px",
                fontWeight: "900",
                color: darkBg,
                lineHeight: "1"
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: "11px",
                color: goldDark,
                fontWeight: "600",
                marginTop: "4px"
              }}>
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Section Tabs */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid " + goldBorder,
        backgroundColor: "#FFFDF0"
      }}>
        {[
          { id: "overview", label: "📈 Overview" },
          { id: "cases", label: "⚖️ My Cases" },
          { id: "documents", label: "📄 Documents" },
        ].map(function(tab) {
          return (
            <button
              key={tab.id}
              onClick={function() { setActiveSection(tab.id); }}
              style={{
                flex: 1,
                padding: "12px",
                border: "none",
                borderBottom: activeSection === tab.id
                  ? "3px solid " + gold
                  : "3px solid transparent",
                backgroundColor: "transparent",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: "700",
                color: activeSection === tab.id ? goldDark : "#94a3b8",
                transition: "all 0.2s"
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "20px", backgroundColor: "#FFFDF0" }}>

        {/* Overview Section */}
        {activeSection === "overview" && (
          <div>
            {cases.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "60px 20px"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚖️</div>
                <h3 style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: darkText,
                  marginBottom: "8px"
                }}>
                  No Cases Yet
                </h3>
                <p style={{ fontSize: "14px", color: goldDark }}>
                  Start by describing your legal problem in the Legal Assistant tab.
                  Your cases will appear here automatically!
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                {/* Cases By Type Chart */}
                <div style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid " + goldBorder
                }}>
                  <h3 style={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: darkText,
                    marginBottom: "16px"
                  }}>
                    📊 Cases By Type
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {Object.keys(caseTypes).map(function(type, index) {
                      var count = caseTypes[type];
                      var percentage = Math.round((count / cases.length) * 100);
                      return (
                        <div key={type}>
                          <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: "6px"
                          }}>
                            <span style={{
                              fontSize: "13px",
                              fontWeight: "600",
                              color: darkText
                            }}>
                              {type}
                            </span>
                            <span style={{
                              fontSize: "13px",
                              fontWeight: "700",
                              color: goldDark
                            }}>
                              {count} ({percentage}%)
                            </span>
                          </div>
                          <div style={{
                            height: "10px",
                            backgroundColor: goldPale,
                            borderRadius: "999px",
                            overflow: "hidden",
                            border: "1px solid " + goldBorder
                          }}>
                            <div style={{
                              height: "100%",
                              width: percentage + "%",
                              background: "linear-gradient(90deg, " + darkBg + ", #2d2200)",
                              borderRadius: "999px",
                              transition: "width 0.5s ease"
                            }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent Cases Preview */}
                <div style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid " + goldBorder
                }}>
                  <h3 style={{
                    fontSize: "15px",
                    fontWeight: "700",
                    color: darkText,
                    marginBottom: "16px"
                  }}>
                    🕐 Recent Cases
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {cases.slice(0, 3).map(function(c) {
                      return (
                        <div key={c.id} style={{
                          backgroundColor: goldPale,
                          borderRadius: "8px",
                          padding: "12px",
                          border: "1px solid " + goldBorder,
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px"
                        }}>
                          <div style={{ flex: 1 }}>
                            <p style={{
                              fontSize: "13px",
                              fontWeight: "700",
                              color: darkText,
                              marginBottom: "2px"
                            }}>
                              {c.type}
                            </p>
                            <p style={{ fontSize: "11px", color: goldDark }}>
                              {c.problem.length > 60
                                ? c.problem.substring(0, 60) + "..."
                                : c.problem}
                            </p>
                          </div>
                          <span style={{
                            fontSize: "11px",
                            color: goldDark,
                            whiteSpace: "nowrap",
                            fontWeight: "600"
                          }}>
                            {c.date}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* Cases Section */}
        {activeSection === "cases" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {cases.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "60px 20px"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
                <p style={{ fontSize: "14px", color: goldDark }}>
                  No cases yet. Start chatting with the Legal Assistant!
                </p>
              </div>
            ) : (
              cases.map(function(c) {
                return (
                  <div key={c.id} style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    padding: "16px",
                    border: "1px solid " + goldBorder,
                    boxShadow: "0 2px 8px rgba(184,134,11,0.08)"
                  }}>

                    {/* Case Header */}
                    <div style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "8px",
                      flexWrap: "wrap",
                      gap: "8px"
                    }}>
                      <div>
                        <span style={{
                          fontSize: "14px",
                          fontWeight: "700",
                          color: darkText
                        }}>
                          {c.type}
                        </span>
                        <span style={{
                          fontSize: "11px",
                          color: goldDark,
                          marginLeft: "8px",
                          fontWeight: "600"
                        }}>
                          {c.date}
                        </span>
                      </div>
                    </div>

                    {/* Law Applied Badge */}
                    {c.lawApplied && (
                      <div style={{
                        display: "inline-block",
                        backgroundColor: darkBg,
                        color: gold,
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        marginBottom: "10px",
                        border: "1px solid " + goldDark
                      }}>
                        ⚖️ {c.lawApplied}
                      </div>
                    )}

                    {/* Problem Text */}
                    <p style={{
                      fontSize: "13px",
                      color: "#475569",
                      lineHeight: "1.5",
                      marginBottom: "12px",
                      backgroundColor: goldPale,
                      padding: "10px",
                      borderRadius: "8px",
                      border: "1px solid " + goldBorder
                    }}>
                      {c.problem.length > 150
                        ? c.problem.substring(0, 150) + "..."
                        : c.problem}
                    </p>

                    {/* Delete Button */}
                    <button
                      onClick={function() { deleteCase(c.id); }}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "8px",
                        border: "1px solid #fecaca",
                        backgroundColor: "white",
                        color: "#dc2626",
                        fontSize: "12px",
                        cursor: "pointer",
                        fontWeight: "600"
                      }}
                    >
                      🗑️ Delete Case
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Documents Section */}
        {activeSection === "documents" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {docs.length === 0 ? (
              <div style={{
                textAlign: "center",
                padding: "60px 20px"
              }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📄</div>
                <p style={{ fontSize: "14px", color: goldDark }}>
                  No documents yet. Generate one in the Documents tab!
                </p>
              </div>
            ) : (
              docs.map(function(doc) {
                return (
                  <div key={doc.id} style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    padding: "16px",
                    border: "1px solid " + goldBorder,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "8px",
                    boxShadow: "0 2px 8px rgba(184,134,11,0.08)"
                  }}>
                    <div>
                      <p style={{
                        fontSize: "14px",
                        fontWeight: "700",
                        color: darkText,
                        marginBottom: "4px"
                      }}>
                        📄 {doc.type.toUpperCase()} — {doc.subject || "Legal Document"}
                      </p>
                      <p style={{ fontSize: "12px", color: goldDark, fontWeight: "500" }}>
                        Generated for {doc.name} • {doc.date}
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <span style={{
                        backgroundColor: darkBg,
                        color: gold,
                        fontSize: "12px",
                        fontWeight: "700",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        border: "1px solid " + goldDark
                      }}>
                        ✅ Generated
                      </span>
                      <button
                        onClick={function() { deleteDoc(doc.id); }}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "8px",
                          border: "1px solid #fecaca",
                          backgroundColor: "white",
                          color: "#dc2626",
                          fontSize: "12px",
                          cursor: "pointer",
                          fontWeight: "600"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default Dashboard;