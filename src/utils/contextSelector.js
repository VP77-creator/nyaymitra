import legalData from "../data/legalData.json";

// Detects which law is most relevant to user's message
export function selectLegalContext(userMessage) {
  var msg = userMessage.toLowerCase();
  var scores = {};

  // Score each law based on keyword matches
  legalData.laws.forEach(function(law) {
    var score = 0;
    law.keywords.forEach(function(keyword) {
      if (msg.includes(keyword.toLowerCase())) {
        score += 1;
      }
    });
    if (score > 0) {
      scores[law.id] = { law: law, score: score };
    }
  });

  // Sort by score and get best match
  var sorted = Object.values(scores).sort(function(a, b) {
    return b.score - a.score;
  });

  if (sorted.length === 0) return null;

  return sorted[0].law;
}

// Builds focused context string for AI
export function buildLegalContext(law) {
  if (!law) return "";

  return `
RELEVANT LAW: ${law.name}

CITIZEN RIGHTS UNDER THIS LAW:
${law.rights.map(function(r, i) { return (i + 1) + ". " + r; }).join("\n")}

STEP BY STEP PROCEDURE:
${law.procedure.join("\n")}

PENALTY FOR VIOLATION: ${law.penalty}
HELPLINE: ${law.helpline}
TIME LIMIT: ${law.timeLimit}

Use the above specific legal information to answer the citizen's query accurately.
`;
}

// Detects case type from message
export function detectCaseType(message) {
  var law = selectLegalContext(message);
  if (!law) return "⚖️ Legal Matter";

  var icons = {
    consumer_protection: "🛒 Consumer Rights",
    tenant_rights: "🏠 Tenant Issue",
    labor_rights: "💼 Labor Rights",
    gig_worker: "🛵 Gig Worker",
    rti: "📋 RTI",
    women_rights: "👩 Women Rights",
    police_complaint: "🚔 Police Matter",
    senior_citizen: "👴 Senior Citizen"
  };

  return icons[law.id] || "⚖️ Legal Matter";
}