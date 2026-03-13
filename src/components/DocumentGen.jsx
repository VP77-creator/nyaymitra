import React, { useState } from "react";
import jsPDF from "jspdf";
import { gold, goldDark, goldPale, goldBorder, darkBg, darkText } from "../utils/colors";

const DOCUMENT_TYPES = [
  { id: "rti", label: "📋 RTI Application", description: "Right to Information request" },
  { id: "complaint", label: "🚔 Police Complaint", description: "Complaint to police station" },
  { id: "consumer", label: "🛒 Consumer Complaint", description: "Consumer forum complaint" },
  { id: "landlord", label: "🏠 Landlord Notice", description: "Legal notice to landlord" },
  { id: "employer", label: "💼 Employer Notice", description: "Notice to employer for wage theft" },
];

var buildPrompt = function(docType, formData) {
  var today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit", month: "long", year: "numeric"
  });

  if (docType === "rti") {
    return `Generate a formal RTI application strictly following Maharashtra RTI format.

Use EXACTLY this format and structure:

---
APPLICATION UNDER RIGHT TO INFORMATION ACT, 2005

To,
The Public Information Officer,
${formData.respondentName || "[Department/Office Name]"},
${formData.respondentAddress || "[Address of Public Authority], Maharashtra"}

Date: ${today}

Subject: Application for Information under Section 6(1) of the RTI Act, 2005

Sir/Madam,

I, ${formData.name || "[Applicant Name]"}, residing at ${formData.address || "[Applicant Address]"}, hereby request the following information under the Right to Information Act, 2005:

INFORMATION SOUGHT:
${formData.subject || "[Information Required]"}

Details: ${formData.details || "[Detailed description]"}

I am enclosing the application fee of Rs. 10/- (Rupees Ten Only) by [Cash/IPO/DD].

I request you to provide the above information within the stipulated time of 30 days as per the provisions of the RTI Act, 2005.

If the information is not available with your office, kindly transfer this application to the concerned Public Information Officer under Section 6(3) of the RTI Act, 2005.

Yours faithfully,

${formData.name || "[Applicant Name]"}
Address: ${formData.address || "[Address]"}
Phone: ${formData.phone || "[Phone Number]"}
Date: ${today}

---

DECLARATION:
I hereby declare that the information sought does not fall under Section 8 of the RTI Act, 2005.

Signature: _______________
Name: ${formData.name || "[Name]"}
---

Note: Application fee of Rs.10/- to be paid by cash, demand draft, or postal order in favor of the Accounts Officer of the concerned public authority.`;
  }

  if (docType === "complaint") {
    return `Generate a formal police complaint strictly following Maharashtra Police complaint format.

Use EXACTLY this format:

---
COMPLAINT UNDER SECTION 154 Cr.P.C.

To,
The Station House Officer,
${formData.respondentName || "[Police Station Name]"} Police Station,
${formData.respondentAddress || "[Address], Maharashtra"}

Date: ${today}

Subject: Complaint regarding ${formData.subject || "[Nature of Complaint]"}

Respected Sir/Madam,

I, ${formData.name || "[Complainant Name]"}, aged ___ years, residing at ${formData.address || "[Address]"}, Mobile: ${formData.phone || "[Phone]"}, wish to lodge a complaint against ${formData.respondentName || "[Accused Name/Organization]"} on the following grounds:

FACTS OF THE COMPLAINT:
${formData.details || "[Detailed description of the incident]"}

DATE AND PLACE OF INCIDENT:
Date: [Date of Incident]
Place: [Place of Incident]

NAME AND ADDRESS OF ACCUSED/RESPONDENT:
Name: ${formData.respondentName || "[Name of Accused]"}
Address: ${formData.respondentAddress || "[Address of Accused]"}

WITNESSES (if any):
1. [Witness Name and Address]

RELIEF SOUGHT:
I request your good office to:
1. Register an FIR against the accused
2. Take necessary legal action as per law
3. Provide me a copy of the FIR free of charge

I am prepared to give further details if required. I declare that the above facts are true to the best of my knowledge and belief.

Yours faithfully,

Signature: _______________
Name: ${formData.name || "[Name]"}
Address: ${formData.address || "[Address]"}
Phone: ${formData.phone || "[Phone]"}
Date: ${today}
---`;
  }

  if (docType === "consumer") {
    return `Generate a formal consumer complaint strictly following Maharashtra Consumer Forum format under Consumer Protection Act 2019.

Use EXACTLY this format:

---
BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION
[DISTRICT NAME], MAHARASHTRA

CONSUMER COMPLAINT NO. _______ OF ${new Date().getFullYear()}

IN THE MATTER OF:

COMPLAINANT:
${formData.name || "[Complainant Name]"}
${formData.address || "[Address]"}
Phone: ${formData.phone || "[Phone]"}
                                              ...COMPLAINANT

VERSUS

OPPOSITE PARTY:
${formData.respondentName || "[Company/Person Name]"}
${formData.respondentAddress || "[Address of Opposite Party]"}
                                              ...OPPOSITE PARTY

COMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

FACTS OF THE COMPLAINT:

1. The Complainant is a consumer as defined under Section 2(7) of the Consumer Protection Act, 2019.

2. The Opposite Party is engaged in [business/service] and is liable under the Consumer Protection Act, 2019.

3. ${formData.details || "[Detailed description of the complaint]"}

4. The Complainant has suffered the following loss/damage:
   Subject: ${formData.subject || "[Nature of complaint]"}

CAUSE OF ACTION:
The cause of action arose on [Date] when the Opposite Party failed to provide proper goods/services.

RELIEF SOUGHT:
The Complainant humbly prays that this Hon'ble Commission may be pleased to:
1. Direct the Opposite Party to refund the amount of Rs. _______
2. Award compensation of Rs. _______ for mental agony and harassment
3. Award litigation costs of Rs. _______
4. Pass any other order as deemed fit and proper

DECLARATION:
I, ${formData.name || "[Name]"}, do hereby declare that the facts stated in the complaint are true and correct to the best of my knowledge and belief.

Date: ${today}
Place: Maharashtra

Signature: _______________
${formData.name || "[Complainant Name]"}
---

LIST OF DOCUMENTS ATTACHED:
1. Copy of bill/invoice
2. Copy of correspondence with Opposite Party
3. Any other relevant document`;
  }

  if (docType === "landlord") {
    return `Generate a formal legal notice to landlord strictly following Maharashtra Rent Control Act format.

Use EXACTLY this format:

---
LEGAL NOTICE

Date: ${today}

To,
${formData.respondentName || "[Landlord Name]"},
${formData.respondentAddress || "[Landlord Address], Maharashtra"}

SENT VIA: Registered Post with Acknowledgement Due

Subject: Legal Notice for ${formData.subject || "Return of Security Deposit and Settlement of Dues"}

Sir/Madam,

Under instructions from and on behalf of my client ${formData.name || "[Tenant Name]"}, residing at ${formData.address || "[Tenant Address]"}, I hereby serve upon you the following legal notice:

1. TENANCY DETAILS:
   My client was a tenant at your property located at [Property Address], Maharashtra, under a rental agreement dated [Date of Agreement].

2. FACTS:
   ${formData.details || "[Detailed description of the dispute]"}

3. LEGAL POSITION:
   Under the Maharashtra Rent Control Act, 1999 and the Transfer of Property Act, 1882, you are legally obligated to:
   a) Return the security deposit within 30 days of vacating
   b) Provide proper notice before eviction
   c) Maintain the property in habitable condition

4. DEMAND:
   You are hereby called upon to comply with the following within 15 (fifteen) days from the receipt of this notice:
   a) Return the full security deposit amount
   b) Provide No-Objection Certificate
   c) Settle all outstanding dues

5. CONSEQUENCE OF NON-COMPLIANCE:
   In the event of your failure to comply within the stipulated time, my client shall be constrained to initiate appropriate legal proceedings before the competent court/authority, including but not limited to:
   a) Filing a case before the Rent Control Tribunal, Maharashtra
   b) Filing a civil suit for recovery of dues
   c) Filing a police complaint under IPC Section 420

This notice is without prejudice to all rights and remedies available to my client.

Yours faithfully,

[Advocate Name]
Advocate, High Court, Bombay
On behalf of:

${formData.name || "[Tenant Name]"}
${formData.address || "[Address]"}
Phone: ${formData.phone || "[Phone]"}
---`;
  }

  if (docType === "employer") {
    return `Generate a formal legal notice to employer strictly following Maharashtra Labour Law format.

Use EXACTLY this format:

---
LEGAL NOTICE UNDER PAYMENT OF WAGES ACT, 1936
AND MINIMUM WAGES ACT, 1948

Date: ${today}

To,
The Proprietor/Managing Director,
${formData.respondentName || "[Employer/Company Name]"},
${formData.respondentAddress || "[Company Address], Maharashtra"}

SENT VIA: Registered Post with Acknowledgement Due

Subject: Legal Notice for ${formData.subject || "Non-Payment of Wages and Dues"}

Sir/Madam,

Under instructions from my client ${formData.name || "[Employee Name]"}, residing at ${formData.address || "[Employee Address]"}, I hereby serve upon you this legal notice:

1. EMPLOYMENT DETAILS:
   My client was employed with your organization as [Designation] from [Joining Date] to [Last Working Date].

2. FACTS OF THE DISPUTE:
   ${formData.details || "[Detailed description of the dispute]"}

3. LEGAL VIOLATIONS:
   Your actions constitute violation of the following laws:
   a) Section 4 of the Payment of Wages Act, 1936 — Wages must be paid by 7th/10th of every month
   b) Minimum Wages Act, 1948 — Minimum wages as notified by Maharashtra Government
   c) Employees' Provident Fund Act, 1952 — PF contributions not deposited
   d) Section 25-F of Industrial Disputes Act, 1947 — Proper notice/compensation not given

4. AMOUNT DUE:
   a) Unpaid salary: Rs. _______
   b) PF dues: Rs. _______
   c) Notice pay: Rs. _______
   d) Other dues: Rs. _______
   TOTAL: Rs. _______

5. DEMAND:
   You are hereby called upon to pay the total outstanding amount within 15 (fifteen) days from receipt of this notice.

6. CONSEQUENCE OF NON-COMPLIANCE:
   Failure to comply will compel my client to:
   a) File complaint before Maharashtra Labour Commissioner
   b) File complaint before the Payment of Wages Authority
   c) Approach the Labour Court, Maharashtra
   d) File complaint with EPFO for PF dues

This notice is without prejudice to all rights and remedies available to my client.

Yours faithfully,

[Advocate Name]
Advocate
On behalf of:

${formData.name || "[Employee Name]"}
${formData.address || "[Address]"}
Phone: ${formData.phone || "[Phone]"}
---`;
  }
};

function DocumentGen({ caseContext }) {
  const [docType, setDocType] = useState("rti");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    subject: "",
    details: caseContext || "",
    respondentName: "",
    respondentAddress: "",
  });
  const [generating, setGenerating] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState("");

  var handleChange = function(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  var generateDocument = async function() {
    setGenerating(true);
    setGeneratedDoc("");

    try {
      var prompt = buildPrompt(docType, formData);

      var response = await fetch("/api/chat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          max_tokens: 1500,
          messages: [
            {
              role: "system",
              content: "You are a Maharashtra legal document specialist. Generate formal legal documents strictly following Maharashtra state official formats. Fill in all the details provided. Do not add any extra commentary — output only the document text."
            },
            {
              role: "user",
              content: prompt
            }
          ]
        })
      });

      var data = await response.json();
      var doc = data.choices[0].message.content;
      setGeneratedDoc(doc);

      var existingDocs = JSON.parse(localStorage.getItem("nyaymitra_docs") || "[]");
      var newDoc = {
        id: Date.now(),
        type: docType,
        name: formData.name,
        subject: formData.subject,
        date: new Date().toLocaleDateString("en-IN"),
        content: doc
      };
      existingDocs.unshift(newDoc);
      localStorage.setItem("nyaymitra_docs", JSON.stringify(existingDocs));

    } catch (error) {
      setGeneratedDoc("Error generating document. Please try again.");
    }

    setGenerating(false);
  };

  var downloadPDF = function() {
    var doc = new jsPDF();
    var margins = 20;
    var pageWidth = doc.internal.pageSize.getWidth();
    var maxWidth = pageWidth - margins * 2;

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("NyayMitra — Official Legal Document", pageWidth / 2, 15, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Maharashtra State Format", pageWidth / 2, 22, { align: "center" });
    doc.setLineWidth(0.5);
    doc.line(margins, 26, pageWidth - margins, 26);

    doc.setFontSize(10);
    var lines = doc.splitTextToSize(generatedDoc, maxWidth);
    var y = 34;
    lines.forEach(function(line) {
      if (y > 275) { doc.addPage(); y = 20; }
      doc.text(line, margins, y);
      y += 6;
    });

    doc.save("NyayMitra_" + docType.toUpperCase() + "_Maharashtra.pdf");
  };

  var inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid " + goldBorder,
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
    backgroundColor: goldPale,
    color: darkText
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
          fontSize: "18px",
          fontWeight: "700",
          color: gold,
          marginBottom: "4px"
        }}>
          📄 Legal Document Generator
        </h2>
        <p style={{ fontSize: "12px", color: "rgba(255,215,0,0.6)" }}>
          Official Maharashtra State Format Documents
        </p>
      </div>

      <div style={{ padding: "20px", backgroundColor: "#FFFDF0" }}>

        {/* Document Type Selector */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{
            fontSize: "13px",
            fontWeight: "700",
            color: goldDark,
            display: "block",
            marginBottom: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.5px"
          }}>
            Select Document Type
          </label>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {DOCUMENT_TYPES.map(function(type) {
              return (
                <button
                  key={type.id}
                  onClick={function() { setDocType(type.id); }}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "2px solid",
                    borderColor: docType === type.id ? goldDark : goldBorder,
                    backgroundColor: docType === type.id ? darkBg : "white",
                    cursor: "pointer",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    transition: "all 0.2s"
                  }}
                >
                  <span style={{
                    fontSize: "15px",
                    fontWeight: "600",
                    color: docType === type.id ? gold : darkText
                  }}>
                    {type.label}
                  </span>
                  <span style={{
                    fontSize: "12px",
                    color: docType === type.id ? "rgba(255,215,0,0.7)" : "#64748b"
                  }}>
                    {type.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
          {[
            { name: "name", label: "Your Full Name", placeholder: "Enter your full name" },
            { name: "address", label: "Your Full Address (Maharashtra)", placeholder: "Flat/House No, Street, City, Pin Code, Maharashtra" },
            { name: "phone", label: "Your Phone Number", placeholder: "Enter your phone number" },
            { name: "subject", label: "Subject / Problem Summary", placeholder: "Brief subject of your complaint" },
            { name: "respondentName", label: docType === "rti" ? "Public Authority Name" : "Against Whom (Name)", placeholder: docType === "rti" ? "Name of Government Department" : "Name of landlord / employer / company" },
            { name: "respondentAddress", label: docType === "rti" ? "Public Authority Address" : "Their Address (Maharashtra)", placeholder: "Complete address in Maharashtra" },
          ].map(function(field) {
            return (
              <div key={field.name}>
                <label style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  color: goldDark,
                  display: "block",
                  marginBottom: "4px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}>
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  style={inputStyle}
                />
              </div>
            );
          })}

          <div>
            <label style={{
              fontSize: "12px",
              fontWeight: "700",
              color: goldDark,
              display: "block",
              marginBottom: "4px",
              textTransform: "uppercase",
              letterSpacing: "0.5px"
            }}>
              Full Details of Your Problem
            </label>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="Describe your problem in detail including dates, amounts, and what happened..."
              rows={4}
              style={{
                ...inputStyle,
                resize: "vertical"
              }}
            />
          </div>
        </div>

        {/* Maharashtra Notice */}
        <div style={{
          backgroundColor: darkBg,
          borderRadius: "10px",
          padding: "12px 16px",
          marginBottom: "16px",
          fontSize: "12px",
          color: gold,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          border: "1px solid " + goldDark
        }}>
          <span>🏛️</span>
          <span>Documents follow official <strong>Maharashtra State</strong> format — ready to submit to authorities.</span>
        </div>

        {/* Generate Button */}
        <button
          onClick={generateDocument}
          disabled={generating || !formData.name || !formData.details}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            cursor: generating || !formData.name || !formData.details ? "not-allowed" : "pointer",
            background: generating || !formData.name || !formData.details
              ? "#e2e8f0"
              : "linear-gradient(135deg, " + darkBg + ", #2d2200)",
            color: generating || !formData.name || !formData.details ? "#94a3b8" : gold,
            fontSize: "16px",
            fontWeight: "700",
            marginBottom: "16px",
            border: generating || !formData.name || !formData.details
              ? "none"
              : "1px solid " + goldDark,
            letterSpacing: "0.5px"
          }}
        >
          {generating ? "⏳ Generating Maharashtra Format Document..." : "⚡ Generate Official Legal Document"}
        </button>

        {/* Generated Document */}
        {generatedDoc && (
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "20px",
            border: "1px solid " + goldBorder,
            boxShadow: "0 4px 16px rgba(184,134,11,0.1)"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
              flexWrap: "wrap",
              gap: "8px"
            }}>
              <div>
                <h3 style={{
                  fontSize: "15px",
                  fontWeight: "700",
                  color: darkText
                }}>
                  ✅ Document Generated!
                </h3>
                <p style={{
                  fontSize: "11px",
                  color: goldDark,
                  marginTop: "2px",
                  fontWeight: "600"
                }}>
                  🏛️ Maharashtra Official Format
                </p>
              </div>
              <button
                onClick={downloadPDF}
                style={{
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  background: "linear-gradient(135deg, #1a5c00, #2d8a00)",
                  color: "#FFD700",
                  fontSize: "13px",
                  fontWeight: "700",
                  border: "1px solid #2d8a00"
                }}
              >
                ⬇️ Download PDF
              </button>
            </div>
            <div style={{
              fontSize: "12px",
              lineHeight: "1.8",
              color: darkText,
              whiteSpace: "pre-wrap",
              maxHeight: "400px",
              overflowY: "auto",
              fontFamily: "monospace",
              backgroundColor: goldPale,
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid " + goldBorder
            }}>
              {generatedDoc}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentGen;