import React, { useState, useRef } from "react";
import { gold, goldDark, goldPale, goldBorder, darkBg, darkText } from "../utils/colors";

function DocScanner() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [pastedText, setPastedText] = useState("");
  const [activeInput, setActiveInput] = useState("upload");
  const fileInputRef = useRef(null);

  var handleFile = function(selectedFile) {
    if (!selectedFile) return;
    var allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(selectedFile.type)) {
      alert("Please upload a JPG or PNG image file.");
      return;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB.");
      return;
    }
    setFile(selectedFile);
    setResult(null);
    var reader = new FileReader();
    reader.onload = function(e) {
      setPreview(e.target.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  var handleDrop = function(e) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  var analyzeText = async function(textToAnalyze) {
    setScanning(true);
    setResult(null);

    try {
      var response = await fetch("/api/chat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are NyayMitra's AI document analyzer specializing in Indian and Maharashtra legal documents.
Analyze the provided document text and respond ONLY in this exact JSON format with no extra text:
{
  "documentType": "Type of document",
  "summary": "Simple 3-4 line summary in plain language",
  "keyPoints": ["point 1", "point 2", "point 3", "point 4"],
  "redFlags": ["unfair clause 1", "illegal clause 2"],
  "yourRights": ["right 1", "right 2", "right 3"],
  "actionRequired": ["action step 1", "action step 2", "action step 3"],
  "urgency": "High/Medium/Low",
  "applicableLaw": "Relevant Indian/Maharashtra law",
  "importantDates": ["deadline 1 if any", "date 2 if any"],
  "moneyInvolved": "Any amount mentioned in document or None"
}`
            },
            {
              role: "user",
              content: "Analyze this legal document:\n\n" + textToAnalyze
            }
          ],
          max_tokens: 2000
        })
      });

      var data = await response.json();
      var text = data.choices[0].message.content;
      var clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
      var parsed = JSON.parse(clean);
      setResult(parsed);

    } catch (error) {
      setResult({ error: "Could not analyze document. Please try again." });
    }

    setScanning(false);
  };

  var scanImage = async function() {
    if (!file || !preview) return;
    setScanning(true);
    setResult(null);

    try {
      var response = await fetch("/api/chat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "meta-llama/llama-4-scout-17b-16e-instruct",
          max_tokens: 2000,
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "image_url",
                  image_url: { url: preview }
                },
                {
                  type: "text",
                  text: `You are NyayMitra's AI document analyzer for Indian legal documents.
First read all the text in this document image carefully.
Then analyze it and respond ONLY in this exact JSON format:
{
  "documentType": "Type of document",
  "summary": "Simple 3-4 line summary in plain language that common citizen understands",
  "keyPoints": ["point 1", "point 2", "point 3", "point 4"],
  "redFlags": ["unfair clause 1", "illegal clause 2"],
  "yourRights": ["right 1", "right 2", "right 3"],
  "actionRequired": ["action step 1", "action step 2", "action step 3"],
  "urgency": "High/Medium/Low",
  "applicableLaw": "Relevant Indian/Maharashtra law",
  "importantDates": ["deadline 1 if any"],
  "moneyInvolved": "Any amount mentioned or None"
}
Respond ONLY with valid JSON. No extra text.`
                }
              ]
            }
          ]
        })
      });

      var data = await response.json();

      if (data.error) {
        setResult({ needsText: true, error: null });
        setScanning(false);
        return;
      }

      var text = data.choices[0].message.content;
      var clean = text.replace(/```json/g, "").replace(/```/g, "").trim();
      var parsed = JSON.parse(clean);
      setResult(parsed);

    } catch (error) {
      setResult({ needsText: true });
    }

    setScanning(false);
  };

  var URGENCY_COLORS = {
    "High": { bg: "#fef2f2", color: "#dc2626", border: "#fecaca" },
    "Medium": { bg: "#fef3c7", color: "#d97706", border: "#fde68a" },
    "Low": { bg: "#f0fdf4", color: "#16a34a", border: "#bbf7d0" },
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
        color: "white"
      }}>
        <h2 style={{
          fontSize: "20px",
          fontWeight: "700",
          color: gold,
          marginBottom: "4px"
        }}>
          📸 AI Document Scanner
        </h2>
        <p style={{ fontSize: "13px", color: "rgba(255,215,0,0.6)" }}>
          Upload or paste any legal document — AI explains it in simple language
        </p>
      </div>

      {/* Input Type Selector */}
      <div style={{
        display: "flex",
        borderBottom: "1px solid " + goldBorder,
        backgroundColor: goldPale
      }}>
        {[
          { id: "upload", label: "📸 Upload Image" },
          { id: "paste", label: "📋 Paste Text" },
        ].map(function(tab) {
          return (
            <button
              key={tab.id}
              onClick={function() {
                setActiveInput(tab.id);
                setResult(null);
              }}
              style={{
                flex: 1,
                padding: "14px",
                border: "none",
                borderBottom: activeInput === tab.id
                  ? "3px solid " + gold
                  : "3px solid transparent",
                backgroundColor: "transparent",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "700",
                color: activeInput === tab.id ? goldDark : "#94a3b8",
                transition: "all 0.2s"
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "20px", backgroundColor: "#FFFDF0" }}>

        {/* Supported Documents */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          marginBottom: "16px"
        }}>
          {[
            "📄 Rent Agreement", "⚖️ Legal Notice",
            "🚔 FIR Copy", "🏛️ Court Summons",
            "💼 Termination Letter", "🏠 Property Document"
          ].map(function(doc) {
            return (
              <span key={doc} style={{
                backgroundColor: "white",
                color: goldDark,
                fontSize: "11px",
                fontWeight: "600",
                padding: "4px 10px",
                borderRadius: "999px",
                border: "1px solid " + goldBorder
              }}>
                {doc}
              </span>
            );
          })}
        </div>

        {/* Upload Image Tab */}
        {activeInput === "upload" && (
          <div>
            <div
              onDrop={handleDrop}
              onDragOver={function(e) { e.preventDefault(); setDragOver(true); }}
              onDragLeave={function() { setDragOver(false); }}
              onClick={function() { fileInputRef.current.click(); }}
              style={{
                border: "2px dashed",
                borderColor: dragOver ? goldDark : goldBorder,
                borderRadius: "16px",
                padding: "32px 20px",
                textAlign: "center",
                cursor: "pointer",
                backgroundColor: dragOver ? goldPale : "white",
                transition: "all 0.2s",
                marginBottom: "16px"
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={function(e) { handleFile(e.target.files[0]); }}
                style={{ display: "none" }}
              />

              {file && preview ? (
                <div>
                  <img
                    src={preview}
                    alt="Document"
                    style={{
                      maxHeight: "180px",
                      maxWidth: "100%",
                      borderRadius: "8px",
                      marginBottom: "12px",
                      boxShadow: "0 2px 12px rgba(184,134,11,0.2)"
                    }}
                  />
                  <p style={{
                    fontSize: "13px",
                    fontWeight: "700",
                    color: darkText,
                    marginBottom: "2px"
                  }}>
                    ✅ {file.name}
                  </p>
                  <p style={{ fontSize: "11px", color: goldDark }}>
                    Click to change
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>📂</div>
                  <p style={{
                    fontSize: "15px",
                    fontWeight: "600",
                    color: darkText,
                    marginBottom: "6px"
                  }}>
                    Drop document image here
                  </p>
                  <p style={{ fontSize: "12px", color: goldDark, marginBottom: "12px" }}>
                    or click to browse
                  </p>
                  <span style={{
                    background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
                    color: gold,
                    padding: "8px 20px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: "700",
                    border: "1px solid " + goldDark
                  }}>
                    Choose Image
                  </span>
                  <p style={{ fontSize: "11px", color: goldDark, marginTop: "10px" }}>
                    JPG, PNG • Max 5MB
                  </p>
                </div>
              )}
            </div>

            {file && (
              <button
                onClick={scanImage}
                disabled={scanning}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: scanning ? "not-allowed" : "pointer",
                  background: scanning
                    ? "#e2e8f0"
                    : "linear-gradient(135deg, " + darkBg + ", #2d2200)",
                  color: scanning ? "#94a3b8" : gold,
                  fontSize: "16px",
                  fontWeight: "700",
                  marginBottom: "16px",
                  border: scanning ? "none" : "1px solid " + goldDark
                }}
              >
                {scanning ? "🔍 Analyzing..." : "🔍 Analyze Document"}
              </button>
            )}
          </div>
        )}

        {/* Paste Text Tab */}
        {activeInput === "paste" && (
          <div>
            <label style={{
              fontSize: "12px",
              fontWeight: "700",
              color: goldDark,
              display: "block",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}>
              Paste your document text here:
            </label>
            <textarea
              value={pastedText}
              onChange={function(e) { setPastedText(e.target.value); }}
              placeholder="Copy and paste the text from your legal document here...

Example: Paste text from your rent agreement, legal notice, termination letter, court summons, etc."
              rows={8}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid " + goldBorder,
                fontSize: "13px",
                outline: "none",
                fontFamily: "inherit",
                resize: "vertical",
                boxSizing: "border-box",
                lineHeight: "1.6",
                marginBottom: "12px",
                backgroundColor: goldPale,
                color: darkText
              }}
            />

            <button
              onClick={function() { analyzeText(pastedText); }}
              disabled={scanning || !pastedText.trim()}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "none",
                cursor: scanning || !pastedText.trim() ? "not-allowed" : "pointer",
                background: scanning || !pastedText.trim()
                  ? "#e2e8f0"
                  : "linear-gradient(135deg, " + darkBg + ", #2d2200)",
                color: scanning || !pastedText.trim() ? "#94a3b8" : gold,
                fontSize: "16px",
                fontWeight: "700",
                marginBottom: "16px",
                border: scanning || !pastedText.trim() ? "none" : "1px solid " + goldDark
              }}
            >
              {scanning ? "🔍 Analyzing..." : "🔍 Analyze Document"}
            </button>
          </div>
        )}

        {/* Vision Failed */}
        {result && result.needsText && (
          <div style={{
            backgroundColor: goldPale,
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "16px",
            border: "1px solid " + goldBorder
          }}>
            <p style={{
              fontSize: "14px",
              fontWeight: "700",
              color: goldDark,
              marginBottom: "8px"
            }}>
              ⚠️ Could not read image directly
            </p>
            <p style={{ fontSize: "13px", color: darkText }}>
              Please switch to the <strong>"📋 Paste Text"</strong> tab and paste the text from your document for analysis.
            </p>
          </div>
        )}

        {/* Scanning Animation */}
        {scanning && (
          <div style={{
            textAlign: "center",
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "12px",
            marginBottom: "16px",
            border: "1px solid " + goldBorder
          }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⚖️</div>
            <p style={{
              fontSize: "15px",
              fontWeight: "600",
              color: darkText,
              marginBottom: "4px"
            }}>
              Analyzing your document...
            </p>
            <p style={{ fontSize: "13px", color: goldDark }}>
              Identifying type, key clauses and your rights
            </p>
          </div>
        )}

        {/* Results */}
        {result && !result.error && !result.needsText && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Document Type + Urgency */}
            <div style={{
              background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
              borderRadius: "12px",
              padding: "16px",
              borderLeft: "4px solid " + gold,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "8px"
            }}>
              <div>
                <p style={{
                  fontSize: "11px",
                  fontWeight: "600",
                  color: "rgba(255,215,0,0.6)",
                  marginBottom: "4px"
                }}>
                  DOCUMENT IDENTIFIED AS
                </p>
                <h3 style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: gold,
                  marginBottom: "4px"
                }}>
                  📄 {result.documentType}
                </h3>
                <p style={{
                  fontSize: "11px",
                  color: "rgba(255,215,0,0.7)",
                  fontWeight: "600"
                }}>
                  ⚖️ {result.applicableLaw}
                </p>
              </div>
              {result.urgency && URGENCY_COLORS[result.urgency] && (
                <div style={{
                  backgroundColor: URGENCY_COLORS[result.urgency].bg,
                  border: "1px solid " + URGENCY_COLORS[result.urgency].border,
                  borderRadius: "8px",
                  padding: "8px 14px",
                  textAlign: "center"
                }}>
                  <p style={{
                    fontSize: "10px",
                    color: "#64748b",
                    fontWeight: "600"
                  }}>
                    URGENCY
                  </p>
                  <p style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    color: URGENCY_COLORS[result.urgency].color
                  }}>
                    {result.urgency}
                  </p>
                </div>
              )}
            </div>

            {/* Money + Dates Row */}
            {(result.moneyInvolved !== "None" || result.importantDates?.length > 0) && (
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {result.moneyInvolved && result.moneyInvolved !== "None" && (
                  <div style={{
                    flex: 1,
                    minWidth: "140px",
                    backgroundColor: "white",
                    borderRadius: "10px",
                    padding: "12px",
                    borderLeft: "3px solid " + gold,
                    border: "1px solid " + goldBorder
                  }}>
                    <p style={{
                      fontSize: "11px",
                      color: goldDark,
                      fontWeight: "700"
                    }}>
                      💰 AMOUNT INVOLVED
                    </p>
                    <p style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      color: darkText,
                      marginTop: "4px"
                    }}>
                      {result.moneyInvolved}
                    </p>
                  </div>
                )}
                {result.importantDates && result.importantDates.length > 0 && result.importantDates[0] !== "" && (
                  <div style={{
                    flex: 1,
                    minWidth: "140px",
                    backgroundColor: "#fef2f2",
                    borderRadius: "10px",
                    padding: "12px",
                    borderLeft: "3px solid #ef4444"
                  }}>
                    <p style={{
                      fontSize: "11px",
                      color: "#64748b",
                      fontWeight: "600"
                    }}>
                      📅 IMPORTANT DATES
                    </p>
                    {result.importantDates.map(function(date, i) {
                      return (
                        <p key={i} style={{
                          fontSize: "13px",
                          fontWeight: "600",
                          color: "#dc2626",
                          marginTop: "4px"
                        }}>
                          {date}
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Summary */}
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
                marginBottom: "8px"
              }}>
                📝 What This Document Says
              </h4>
              <p style={{ fontSize: "14px", color: darkText, lineHeight: "1.7" }}>
                {result.summary}
              </p>
            </div>

            {/* Key Points */}
            {result.keyPoints && result.keyPoints.length > 0 && (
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
                  🔑 Key Points
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.keyPoints.map(function(point, i) {
                    return (
                      <div key={i} style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        backgroundColor: goldPale,
                        padding: "10px 12px",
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
                          flexShrink: 0
                        }}>
                          {i + 1}
                        </span>
                        <span style={{ fontSize: "13px", color: darkText, lineHeight: "1.5" }}>
                          {point}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Red Flags */}
            {result.redFlags && result.redFlags.length > 0 && result.redFlags[0] !== "" && (
              <div style={{
                backgroundColor: "#fef2f2",
                borderRadius: "12px",
                padding: "16px",
                borderLeft: "4px solid #ef4444"
              }}>
                <h4 style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#dc2626",
                  marginBottom: "12px"
                }}>
                  🚨 Red Flags
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.redFlags.map(function(flag, i) {
                    return (
                      <div key={i} style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start"
                      }}>
                        <span style={{ flexShrink: 0 }}>⚠️</span>
                        <span style={{ fontSize: "13px", color: "#7f1d1d", lineHeight: "1.5" }}>
                          {flag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Your Rights */}
            {result.yourRights && result.yourRights.length > 0 && (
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
                  marginBottom: "12px"
                }}>
                  🛡️ Your Rights
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.yourRights.map(function(right, i) {
                    return (
                      <div key={i} style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start"
                      }}>
                        <span style={{ flexShrink: 0, color: goldDark }}>✅</span>
                        <span style={{ fontSize: "13px", color: darkText, lineHeight: "1.5" }}>
                          {right}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Action Required */}
            {result.actionRequired && result.actionRequired.length > 0 && (
              <div style={{
                backgroundColor: darkBg,
                borderRadius: "12px",
                padding: "16px",
                borderLeft: "4px solid " + gold
              }}>
                <h4 style={{
                  fontSize: "14px",
                  fontWeight: "700",
                  color: gold,
                  marginBottom: "12px"
                }}>
                  📋 What You Should Do Now
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {result.actionRequired.map(function(action, i) {
                    return (
                      <div key={i} style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start"
                      }}>
                        <span style={{
                          backgroundColor: gold,
                          color: darkBg,
                          borderRadius: "50%",
                          width: "20px",
                          height: "20px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "11px",
                          fontWeight: "800",
                          flexShrink: 0
                        }}>
                          {i + 1}
                        </span>
                        <span style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.85)",
                          lineHeight: "1.5"
                        }}>
                          {action}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Scan Another */}
            <button
              onClick={function() {
                setFile(null);
                setPreview(null);
                setResult(null);
                setPastedText("");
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
              🔍 Scan Another Document
            </button>

          </div>
        )}
      </div>
    </div>
  );
}

export default DocScanner;