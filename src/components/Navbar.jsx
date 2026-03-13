import React from "react";
import { gold, goldDark, darkBg } from "../utils/colors";
import { useAuth } from "../context/AuthContext";

function Navbar({ onBackHome, onLogout }) {
  const { user, isAuthenticated } = useAuth();

  return (
    <nav style={{
      backgroundColor: darkBg,
      borderBottom: "1px solid rgba(255,215,0,0.2)",
      boxShadow: "0 2px 16px rgba(184,134,11,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>

        {/* Logo + Title */}
        <div
          onClick={onBackHome}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            cursor: "pointer"
          }}
        >
          <div style={{
            width: "44px",
            height: "44px",
            background: "linear-gradient(135deg, #2d2200, #3d3000)",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            border: "1px solid rgba(255,215,0,0.3)",
            boxShadow: "0 4px 12px rgba(184,134,11,0.3)"
          }}>
            ⚖️
          </div>
          <div>
            <h1 style={{
              fontSize: "20px",
              fontWeight: "800",
              color: gold,
              letterSpacing: "0.5px",
              lineHeight: "1"
            }}>
              NyayMitra
            </h1>
            <p style={{
              fontSize: "11px",
              color: "rgba(255,215,0,0.5)",
              letterSpacing: "1px",
              marginTop: "2px"
            }}>
              न्याय मित्र • Your Legal Companion
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          {isAuthenticated ? (
            <>
              <span style={{
                backgroundColor: "rgba(255,215,0,0.1)",
                color: gold,
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(255,215,0,0.2)"
              }}>
                👤 {user?.name || "User"}
              </span>
              <button
                onClick={onLogout}
                style={{
                  background: "rgba(255, 107, 107, 0.2)",
                  color: "#FF6B6B",
                  fontSize: "12px",
                  fontWeight: "700",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  border: "1px solid #FF6B6B",
                  cursor: "pointer"
                }}
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <span style={{
                backgroundColor: "rgba(255,215,0,0.1)",
                color: gold,
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(255,215,0,0.2)"
              }}>
                🟢 AI Powered
              </span>
              <span style={{
                backgroundColor: "rgba(255,215,0,0.1)",
                color: gold,
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 12px",
                borderRadius: "999px",
                border: "1px solid rgba(255,215,0,0.2)"
              }}>
                🆓 Free
              </span>
            </>
          )}
          <button
            onClick={onBackHome}
            style={{
              background: "linear-gradient(135deg, #FFD700, #B8860B)",
              color: darkBg,
              fontSize: "12px",
              fontWeight: "700",
              padding: "6px 14px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer"
            }}
          >
            🏠 Home
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;