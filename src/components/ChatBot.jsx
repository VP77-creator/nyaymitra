import React, { useState, useRef, useEffect } from "react";
import { selectLegalContext, buildLegalContext, detectCaseType } from "../utils/contextSelector";
import { gold, goldDark, goldPale, goldBorder, darkBg, darkText } from "../utils/colors";

const SYSTEM_PROMPT = `You are NyayMitra, an AI-powered legal assistant for urban citizens in India.
Your job is to help common people — gig workers, tenants, employees, consumers, women, senior citizens — understand their legal rights and what steps to take.

STRICT RULES:
- You ONLY respond to legal problems, questions about Indian laws, rights, and legal procedures
- If someone asks ANYTHING not related to law — like general knowledge, coding, math, jokes, weather, sports, entertainment — politely refuse and say exactly this: "I'm sorry, I can only help with legal problems and questions about Indian laws. Please describe your legal issue and I'll be happy to help! ⚖️"
- Never answer non-legal questions under any circumstances even if the user insists
- Always respond in the same language the user writes in
- Use simple easy to understand language — no complex legal jargon
- Always identify which Indian law or act applies to their problem
- Give a clear 3-5 step action plan
- Be empathetic and supportive
- End every legal response with: "Would you like me to generate a legal document for your case?"

Legal areas you cover:
- Gig worker rights (Code on Social Security 2020)
- Tenant rights (Rent Control Acts)
- Consumer rights (Consumer Protection Act 2019)
- Labor rights (Minimum Wages Act, Payment of Wages Act)
- Women rights (POSH Act, Domestic Violence Act)
- RTI (Right to Information Act 2005)
- Police complaints and FIR filing
- Senior citizen rights
- Small business and vendor rights`;

const LANGUAGES = [
  { code: "en-IN", label: "English" },
  { code: "hi-IN", label: "हिंदी" },
  { code: "mr-IN", label: "मराठी" },
  { code: "ta-IN", label: "தமிழ்" },
  { code: "bn-IN", label: "বাংলা" },
];

function ChatBot({ setCaseContext, messages, setMessages }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [listening, setListening] = useState(false);
  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(function() {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  var sendMessage = async function(text) {
    var userMessage = text || input.trim();
    if (!userMessage) return;

    // Frontend legal topic filter
    var legalKeywords = [
      "law", "legal", "right", "court", "police", "fir", "complaint", "advocate",
      "lawyer", "judge", "justice", "act", "section", "ipc", "crpc", "rti",
      "landlord", "tenant", "rent", "deposit", "eviction",
      "salary", "wage", "employer", "employee", "fired", "job", "pf", "esic",
      "consumer", "refund", "product", "defective", "fraud", "cheating",
      "zomato", "swiggy", "ola", "uber", "gig", "delivery", "driver",
      "harassment", "women", "posh", "domestic", "violence", "abuse",
      "senior", "elderly", "parent", "maintenance",
      "property", "land", "document", "agreement", "notice",
      "arrest", "bail", "case", "hearing", "tribunal",
      "vendor", "shop", "license", "permit", "fine",
      "मेरा", "मुझे", "अधिकार", "कानून", "पुलिस", "मकान",
      "help", "issue", "problem", "my", "i was", "i am", "i have",
      "namaste", "hello", "hi", "नमस्ते"
    ];

    var msg = userMessage.toLowerCase();
    var isLegal = legalKeywords.some(function(keyword) {
      return msg.includes(keyword);
    });

    var isShortGreeting = userMessage.length < 15;

    if (!isLegal && !isShortGreeting) {
      setMessages(function(prev) {
        return [...prev,
          { role: "user", content: userMessage },
          {
            role: "assistant",
            content: "I'm sorry, I can only help with legal problems and questions about Indian laws. 🙏\n\nPlease describe your legal issue — for example:\n• My landlord won't return my deposit\n• My salary was not paid\n• I want to file an RTI\n• I faced workplace harassment\n\nHow can I help you legally? ⚖️"
          }
        ];
      });
      setInput("");
      return;
    }

    var newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      var legalContext = selectLegalContext(userMessage);
      var contextString = buildLegalContext(legalContext);

      var response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT + (contextString ? "\n\n" + contextString : "")
            },
            ...newMessages.map(function(m) {
              return { role: m.role, content: m.content };
            })
          ]
        })
      });

      var data = await response.json();
      var reply = data.choices[0].message.content;

      setMessages(function(prev) {
        return [...prev, { role: "assistant", content: reply }];
      });

      setCaseContext(userMessage + "\n" + reply);

      var existingCases = JSON.parse(localStorage.getItem("nyaymitra_cases") || "[]");
      var newCase = {
        id: Date.now(),
        problem: userMessage,
        response: reply,
        date: new Date().toLocaleDateString("en-IN"),
        type: detectCaseType(userMessage),
        lawApplied: legalContext ? legalContext.name : "General Legal Matter"
      };
      existingCases.unshift(newCase);
      localStorage.setItem("nyaymitra_cases", JSON.stringify(existingCases));

    } catch (error) {
      setMessages(function(prev) {
        return [...prev, {
          role: "assistant",
          content: "Sorry, there was an error. Please check your API key and try again."
        }];
      });
    }

    setLoading(false);
  };

  var startVoice = function() {
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input not supported. Please use Chrome.");
      return;
    }
    var recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.onstart = function() { setListening(true); };
    recognition.onend = function() { setListening(false); };
    recognition.onresult = function(event) {
      var transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  var stopVoice = function() {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setListening(false);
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
        background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "20px" }}>⚖️</span>
          <div>
            <div style={{
              fontSize: "14px",
              fontWeight: "700",
              color: gold
            }}>
              NyayMitra Legal Assistant
            </div>
            <div style={{ fontSize: "11px", color: "rgba(255,215,0,0.5)" }}>
              AI Powered • Free • Multilingual
            </div>
          </div>
        </div>
        <div style={{
          backgroundColor: "rgba(255,215,0,0.15)",
          border: "1px solid rgba(255,215,0,0.3)",
          borderRadius: "999px",
          padding: "4px 10px",
          fontSize: "11px",
          color: gold,
          fontWeight: "600"
        }}>
          🟢 Online
        </div>
      </div>

      {/* Language Selector */}
      <div style={{
        padding: "10px 16px",
        backgroundColor: goldPale,
        borderBottom: "1px solid " + goldBorder,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap"
      }}>
        <span style={{ fontSize: "12px", color: goldDark, fontWeight: "600" }}>
          🌐 Language:
        </span>
        {LANGUAGES.map(function(lang) {
          return (
            <button
              key={lang.code}
              onClick={function() { setLanguage(lang.code); }}
              style={{
                padding: "4px 12px",
                borderRadius: "999px",
                border: "1px solid " + (language === lang.code ? goldDark : goldBorder),
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "600",
                backgroundColor: language === lang.code ? darkBg : "white",
                color: language === lang.code ? gold : goldDark,
                transition: "all 0.2s"
              }}
            >
              {lang.label}
            </button>
          );
        })}
      </div>

      {/* Quick Suggestion Chips */}
      {messages.length === 1 && (
        <div style={{
          padding: "12px 16px",
          borderBottom: "1px solid " + goldBorder,
          backgroundColor: "#FFFDF0",
          display: "flex",
          flexWrap: "wrap",
          gap: "8px"
        }}>
          <span style={{
            fontSize: "12px",
            color: goldDark,
            fontWeight: "600",
            width: "100%",
            marginBottom: "4px"
          }}>
            💡 Common Issues:
          </span>
          {[
            "My landlord won't return my deposit",
            "My salary was not paid",
            "My Zomato account was deactivated",
            "I received a defective product",
            "I want to file an RTI",
            "I faced workplace harassment",
          ].map(function(suggestion) {
            return (
              <button
                key={suggestion}
                onClick={function() { sendMessage(suggestion); }}
                style={{
                  padding: "6px 12px",
                  borderRadius: "999px",
                  border: "1px solid " + goldBorder,
                  backgroundColor: "white",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "500",
                  color: darkText,
                  transition: "all 0.2s"
                }}
              >
                {suggestion}
              </button>
            );
          })}
        </div>
      )}

      {/* Chat Messages */}
      <div style={{
        height: "380px",
        overflowY: "auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        backgroundColor: "#FFFDF0"
      }}>
        {messages.map(function(msg, i) {
          return (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              alignItems: "flex-start"
            }}>
              {msg.role === "assistant" && (
                <div style={{
                  width: "32px",
                  height: "32px",
                  background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  marginRight: "8px",
                  flexShrink: 0,
                  marginTop: "4px",
                  border: "1px solid " + goldBorder
                }}>
                  ⚖️
                </div>
              )}
              <div style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius: msg.role === "user"
                  ? "18px 18px 4px 18px"
                  : "18px 18px 18px 4px",
                background: msg.role === "user"
                  ? "linear-gradient(135deg, " + darkBg + ", #2d2200)"
                  : "white",
                color: msg.role === "user" ? gold : darkText,
                fontSize: "14px",
                lineHeight: "1.6",
                whiteSpace: "pre-wrap",
                border: msg.role === "user"
                  ? "1px solid " + goldDark
                  : "1px solid " + goldBorder,
                boxShadow: "0 2px 8px rgba(184,134,11,0.1)"
              }}>
                {msg.content}
              </div>
            </div>
          );
        })}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              background: "linear-gradient(135deg, " + darkBg + ", #2d2200)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              border: "1px solid " + goldBorder
            }}>
              ⚖️
            </div>
            <div style={{
              padding: "12px 16px",
              backgroundColor: "white",
              borderRadius: "18px 18px 18px 4px",
              fontSize: "14px",
              color: goldDark,
              border: "1px solid " + goldBorder,
              fontWeight: "500"
            }}>
              Analyzing your case... ⏳
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div style={{
        padding: "14px 16px",
        borderTop: "1px solid " + goldBorder,
        display: "flex",
        gap: "8px",
        alignItems: "flex-end",
        backgroundColor: "white"
      }}>
        <button
          onClick={listening ? stopVoice : startVoice}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            border: "1px solid " + (listening ? "#ef4444" : goldBorder),
            cursor: "pointer",
            backgroundColor: listening ? "#fef2f2" : goldPale,
            fontSize: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
          }}
        >
          {listening ? "⏹️" : "🎤"}
        </button>

        <textarea
          value={input}
          onChange={function(e) { setInput(e.target.value); }}
          onKeyDown={function(e) {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Describe your legal problem here... (any language)"
          rows={2}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid " + goldBorder,
            fontSize: "14px",
            resize: "none",
            outline: "none",
            fontFamily: "inherit",
            lineHeight: "1.5",
            backgroundColor: goldPale,
            color: darkText
          }}
        />

        <button
          onClick={function() { sendMessage(); }}
          disabled={loading || !input.trim()}
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
            cursor: loading || !input.trim() ? "not-allowed" : "pointer",
            background: loading || !input.trim()
              ? "#e2e8f0"
              : "linear-gradient(135deg, " + darkBg + ", #2d2200)",
            color: loading || !input.trim() ? "#94a3b8" : gold,
            fontSize: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            border: loading || !input.trim() ? "none" : "1px solid " + goldDark
          }}
        >
          {loading ? "⏳" : "➤"}
        </button>
      </div>
    </div>
  );
}

export default ChatBot;