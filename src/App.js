import DocScanner from "./components/DocScanner";
import React, { useState } from "react";
import ChatBot from "./components/ChatBot";
import DocumentGen from "./components/DocumentGen";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import LawFinder from "./components/LawFinder";
import Dashboard from "./components/Dashboard";
import LawyerMarketplace from "./components/LawyerMarketplace";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { AuthProvider, useAuth } from "./context/AuthContext";

var gold = "#FFD700";
var goldDark = "#B8860B";
var goldPale = "#FFF8DC";
var goldBorder = "#E8C84A";
var darkBg = "#1a1400";

function AppContent() {
  const [activeTab, setActiveTab] = useState("chat");
  const [caseContext, setCaseContext] = useState("");
  const [showLanding, setShowLanding] = useState(true);
  const [authMode, setAuthMode] = useState(null); // null, 'login', 'signup'
  const { isAuthenticated, logout } = useAuth();

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "नमस्ते! I am NyayMitra — your free AI legal assistant. 🙏\n\nTell me your legal problem in any language — Hindi, English, Marathi, Tamil, or Bengali. I will explain your rights and tell you exactly what to do.\n\nWhat is your problem?"
    }
  ]);

  // Show login screen if not authenticated and not on landing
  if (!isAuthenticated && showLanding === false) {
    if (authMode === "login") {
      return (
        <Login
          onSuccess={() => {
            setShowLanding(false);
            setAuthMode(null);
          }}
          onSwitchToSignup={() => setAuthMode("signup")}
        />
      );
    }
    if (authMode === "signup") {
      return (
        <Signup
          onSuccess={() => {
            setShowLanding(false);
            setAuthMode(null);
          }}
          onSwitchToLogin={() => setAuthMode("login")}
        />
      );
    }
  }

  if (showLanding) {
    return (
      <LandingPage 
        onGetStarted={() => {
          setAuthMode("login");
          setShowLanding(false);
        }} 
      />
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FFFDF0" }}>

      <Navbar 
        onBackHome={() => { 
          setShowLanding(true); 
          setAuthMode(null);
        }}
        onLogout={() => {
          logout();
          setShowLanding(true);
          setAuthMode(null);
        }}
      />

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px" }}>

        {/* Tab Switcher */}
        <div style={{
          display: "flex",
          gap: "8px",
          marginBottom: "24px",
          backgroundColor: darkBg,
          padding: "6px",
          borderRadius: "16px",
          border: "1px solid rgba(255,215,0,0.2)",
          boxShadow: "0 4px 16px rgba(184,134,11,0.2)",
          overflowX: "auto"
        }}>
          {[
            { id: "chat", label: "⚖️ Legal Assistant" },
            { id: "docs", label: "📄 Documents" },
            { id: "laws", label: "🔍 Law Finder" },
            { id: "lawyers", label: "👨‍⚖️ Lawyers" },
            { id: "scan", label: "📸 Doc Scanner" },
            { id: "dashboard", label: "📊 Dashboard" },
          ].map(function(tab) {
            var isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={function() { setActiveTab(tab.id); }}
                style={{
                  flex: 1,
                  padding: "12px 8px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  fontSize: "13px",
                  cursor: "pointer",
                  border: "none",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                  background: isActive
                    ? "linear-gradient(135deg, #FFD700, #B8860B)"
                    : "transparent",
                  color: isActive ? darkBg : "rgba(255,215,0,0.5)",
                  boxShadow: isActive
                    ? "0 4px 12px rgba(184,134,11,0.4)"
                    : "none"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "chat" ? (
          <ChatBot setCaseContext={setCaseContext} messages={messages} setMessages={setMessages} />
        ) : activeTab === "docs" ? (
          <DocumentGen caseContext={caseContext} />
        ) : activeTab === "laws" ? (
          <LawFinder />
        ) : activeTab === "lawyers" ? (
          <LawyerMarketplace />
        ) : activeTab === "scan" ? (
          <DocScanner />
        ) : (
          <Dashboard />
        )}

      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;