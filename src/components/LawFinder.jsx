import React, { useState } from "react";
import { gold, goldDark, goldPale, goldBorder, darkBg, darkText } from "../utils/colors";

const POPULAR_LAWS = [
  { icon: "🛵", label: "Gig Worker Rights", query: "Code on Social Security 2020 gig workers" },
  { icon: "🏠", label: "Tenant Rights", query: "Rent Control Act tenant rights India" },
  { icon: "🛒", label: "Consumer Rights", query: "Consumer Protection Act 2019" },
  { icon: "👩", label: "Women Safety", query: "POSH Act workplace harassment women" },
  { icon: "📋", label: "RTI Act", query: "Right to Information Act 2005" },
  { icon: "💼", label: "Labor Rights", query: "Minimum Wages Act Payment of Wages Act" },
  { icon: "👴", label: "Senior Citizen Rights", query: "Senior Citizens Act 2007 India" },
  { icon: "🏪", label: "Street Vendor Rights", query: "Street Vendors Protection Act 2014" },
];

function LawFinder() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  var searchLaw = async function(searchQuery) {
    var q = searchQuery || query.trim();
    if (!q) return;

    setLoading(true);
    setResult(null);
    setSearched(true);

    try {
      var response = await fetch("/api/chat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          max_tokens: 1500,
          messages: [
            {
              role: "system",
              content: `You are NyayMitra's Law Finder — a strict Indian legal database assistant.

STRICT RULES:
- You ONLY answer questions about Indian laws, acts, legal rights, and legal procedures
- If someone searches for ANYTHING not related to Indian law — respond with ONLY this JSON:
{"error": "I can only provide information about Indian laws and legal rights. Please search for a specific Indian law or legal topic."}
- Never answer non-legal queries under any circumstances

WHEN QUERY IS LEGAL — Always respond in this exact JSON format with no extra text:
{
  "lawName": "Full name of the law",
  "year": "Year enacted",
  "purpose": "One line purpose of this law",
  "keyRights": ["right 1", "right 2", "right 3", "right 4"],
  "whoItProtects": "Who this law protects",
  "howToUse": ["step 1", "step 2", "step 3"],
  "penalty": "Penalty for violation",
  "importantFact": "One surprising or important fact about this law"
}`
            },
            {
              role: "user",
              content: "Explain this Indian law in simple language: " + q
            }
          ]
        })
      });

      var data = await response.json();
      var text = data.choices[0].message.content;
      var clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
      var parsed = JSON.parse(clean);
      setResult(parsed);

    } catch (error) {
      setResult({ error: "Could not fetch law details. Please try again." });
    }

    setLoading(false);
  };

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
        textAlign: "center"
      }}>
        <h2 style={{
          fontSize: "20px",
          fontWeight: "700",
          color: gold,
          marginBottom: "4px"
        }}>
          🔍 Indian Law Finder
        </h2>
        <p style={{ fontSize: "13px", color: "rgba(255,215,0,0.6)" }}>
          Search any Indian law and understand it in simple language
        </p>
      </div>

      <div style={{ padding: "20px", backgroundColor: "#FFFDF0" }}>

        {/* Search Bar */}
        <div style={{
          display: "flex",
          gap: "8px",
          marginBottom: "20px"
        }}>
          <input
            type="text"
            value={query}
            onChange={function(e) { setQuery(e.target.value); }}
            onKeyDown={function(e) {
              if (e.key === "Enter") searchLaw();
            }}
            placeholder="Search any law... e.g. RTI Act, POSH Act, Consumer Protection"
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "12px",
              border: "1px solid " + goldBorder,
              fontSize: "14px",
              outline: "none",
              fontFamily: "inherit",
              backgroundColor: goldPale,
              color: darkText
            }}
          />
          <button
            onClick={function() { searchLaw(); }}
            disabled={loading || !query.trim()}
            style={{
              padding: "12px 20px",
              borderRadius: "12px",
              border: "none",
              cursor: loading || !query.trim() ? "not-allowed" : "pointer",
              background: loading || !query.trim()
                ? "#e2e8f0"
                : "linear-gradient(135deg, " + darkBg + ", #2d2200)",
              color: loading || !query.trim() ? "#94a3b8" : gold,
              fontSize: "15px",
              fontWeight: "700",
              whiteSpace: "nowrap",
              border: loading || !query.trim() ? "none" : "1px solid " + goldDark
            }}
          >
            {loading ? "⏳" : "🔍 Search"}
          </button>
        </div>

        {/* Popular Laws */}
        {!searched && (
          <div style={{ marginBottom: "24px" }}>
            <p style={{
              fontSize: "12px",
              fontWeight: "700",
              color: goldDark,
              marginBottom: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}>
              Popular Laws:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {POPULAR_LAWS.map(function(law) {
                return (
                  <button
                    key={law.label}
                    onClick={function() {
                      setQuery(law.query);
                      searchLaw(law.query);
                    }}
                    style={{
                      padding: "8px 14px",
                      borderRadius: "999px",
                      border: "1px solid " + goldBorder,
                      backgroundColor: "white",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "500",
                      color: darkText,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.2s"
                    }}
                  >
                    {law.icon} {law.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{
            textAlign: "center",
            padding: "40px",
            backgroundColor: "white",
            borderRadius: "12px",
            border: "1px solid " + goldBorder
          }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚖️</div>
            <p style={{
              fontSize: "15px",
              fontWeight: "600",
              color: goldDark
            }}>
              Searching Indian law database...
            </p>
          </div>
        )}

        {/* Error */}
        {result && result.error && (
          <div style={{
            backgroundColor: "#fef2f2",
            borderRadius: "12px",
            padding: "16px",
            color: "#dc2626",
            fontSize: "14px",
            border: "1px solid #fecaca"
          }}>
            ❌ {result.error}
          </div>
        )}

        {/* Result */}
        {result && !result.error && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Law Name Header */}
            <div style={{
              background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
              borderRadius: "12px",
              padding: "20px",
              borderLeft: "4px solid " + gold
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "8px"
              }}>
                <div>
                  <h3 style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: gold,
                    marginBottom: "4px"
                  }}>
                    ⚖️ {result.lawName}
                  </h3>
                  <p style={{
                    fontSize: "13px",
                    color: "rgba(255,215,0,0.7)",
                    fontWeight: "600"
                  }}>
                    Enacted: {result.year}
                  </p>
                </div>
                <span style={{
                  backgroundColor: "rgba(255,215,0,0.15)",
                  color: gold,
                  fontSize: "12px",
                  fontWeight: "700",
                  padding: "4px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,215,0,0.3)"
                }}>
                  Indian Law
                </span>
              </div>
              <p style={{
                fontSize: "14px",
                color: "rgba(255,255,255,0.8)",
                marginTop: "12px",
                lineHeight: "1.6"
              }}>
                {result.purpose}
              </p>
            </div>

            {/* Who It Protects */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "16px",
              borderLeft: "4px solid " + gold,
              border: "1px solid " + goldBorder
            }}>
              <h4 style={{
                fontSize: "14px",
                fontWeight: "700",
                color: goldDark,
                marginBottom: "8px"
              }}>
                👥 Who It Protects
              </h4>
              <p style={{ fontSize: "14px", color: darkText, lineHeight: "1.6" }}>
                {result.whoItProtects}
              </p>
            </div>

            {/* Key Rights */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "16px",
              border: "1px solid " + goldBorder
            }}>
              <h4 style={{
                fontSize: "14px",
                fontWeight: "700",
                color: goldDark,
                marginBottom: "12px"
              }}>
                🛡️ Your Key Rights
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {result.keyRights && result.keyRights.map(function(right, i) {
                  return (
                    <div key={i} style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      padding: "10px 12px",
                      backgroundColor: goldPale,
                      borderRadius: "8px",
                      border: "1px solid " + goldBorder
                    }}>
                      <span style={{
                        backgroundColor: darkBg,
                        color: gold,
                        borderRadius: "50%",
                        width: "20px",
                        height: "20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: "700",
                        flexShrink: 0,
                        marginTop: "1px"
                      }}>
                        {i + 1}
                      </span>
                      <span style={{ fontSize: "14px", color: darkText, lineHeight: "1.5" }}>
                        {right}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* How To Use */}
            <div style={{
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "16px",
              border: "1px solid " + goldBorder
            }}>
              <h4 style={{
                fontSize: "14px",
                fontWeight: "700",
                color: goldDark,
                marginBottom: "12px"
              }}>
                📋 How To Use This Law
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {result.howToUse && result.howToUse.map(function(step, i) {
                  return (
                    <div key={i} style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px"
                    }}>
                      <span style={{
                        backgroundColor: goldDark,
                        color: "white",
                        borderRadius: "50%",
                        width: "22px",
                        height: "22px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: "700",
                        flexShrink: 0,
                        marginTop: "1px"
                      }}>
                        {i + 1}
                      </span>
                      <span style={{ fontSize: "14px", color: darkText, lineHeight: "1.6" }}>
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Penalty + Important Fact */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div style={{
                flex: 1,
                minWidth: "200px",
                backgroundColor: "#fef2f2",
                borderRadius: "12px",
                padding: "16px",
                borderLeft: "4px solid #dc2626"
              }}>
                <h4 style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#dc2626",
                  marginBottom: "8px"
                }}>
                  ⚠️ Penalty For Violation
                </h4>
                <p style={{ fontSize: "13px", color: darkText, lineHeight: "1.6" }}>
                  {result.penalty}
                </p>
              </div>

              <div style={{
                flex: 1,
                minWidth: "200px",
                backgroundColor: darkBg,
                borderRadius: "12px",
                padding: "16px",
                borderLeft: "4px solid " + gold
              }}>
                <h4 style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: gold,
                  marginBottom: "8px"
                }}>
                  💡 Did You Know?
                </h4>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", lineHeight: "1.6" }}>
                  {result.importantFact}
                </p>
              </div>
            </div>

            {/* Search Again */}
            <button
              onClick={function() {
                setResult(null);
                setSearched(false);
                setQuery("");
              }}
              style={{
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid " + goldBorder,
                backgroundColor: "white",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "700",
                color: goldDark
              }}
            >
              🔍 Search Another Law
            </button>

          </div>
        )}
      </div>
    </div>
  );
}

export default LawFinder;