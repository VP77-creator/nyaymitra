import React from "react";
import { goldDark as gold, goldPale, goldBorder, darkText, lightText } from "../utils/colors";

var goldBright = "#FFD700";

function LandingPage({ onGetStarted }) {
  return (
    <div style={{ backgroundColor: "#FFFDF0", minHeight: "100vh", fontFamily: "inherit" }}>

      {/* Navbar */}
      <nav style={{
        backgroundColor: darkText,
        padding: "14px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 12px rgba(184,134,11,0.3)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "28px" }}>⚖️</span>
          <div>
            <span style={{
              fontSize: "22px",
              fontWeight: "800",
              color: goldBright,
              letterSpacing: "1px"
            }}>
              NyayMitra
            </span>
            <div style={{ fontSize: "10px", color: "#c8a800", letterSpacing: "2px" }}>
              न्याय मित्र
            </div>
          </div>
        </div>
        <button
          onClick={onGetStarted}
          style={{
            padding: "10px 24px",
            borderRadius: "999px",
            border: "2px solid " + goldBright,
            backgroundColor: "transparent",
            color: goldBright,
            fontSize: "14px",
            fontWeight: "700",
            cursor: "pointer",
            letterSpacing: "0.5px"
          }}
        >
          Get Started →
        </button>
      </nav>

      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(135deg, #1a1400 0%, #2d2200 50%, #1a1400 100%)",
        padding: "80px 32px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Gold decorative circles */}
        <div style={{
          position: "absolute", top: "-60px", left: "-60px",
          width: "200px", height: "200px", borderRadius: "50%",
          backgroundColor: "rgba(255,215,0,0.05)"
        }} />
        <div style={{
          position: "absolute", bottom: "-80px", right: "-80px",
          width: "300px", height: "300px", borderRadius: "50%",
          backgroundColor: "rgba(255,215,0,0.04)"
        }} />

        

        <h1 style={{
          fontSize: "48px",
          fontWeight: "900",
          color: "white",
          marginBottom: "8px",
          lineHeight: "1.1"
        }}>
          Your Legal Rights,
        </h1>
        <h1 style={{
          fontSize: "48px",
          fontWeight: "900",
          background: "linear-gradient(90deg, #FFD700, #B8860B, #FFD700)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "26px",
          lineHeight: "1.1"
        }}>
         Aapki Awaaz, Aapka Nyay
        </h1>

        <p style={{
          fontSize: "18px",
          color: "rgba(255,255,255,0.75)",
          maxWidth: "600px",
          margin: "0 auto 40px auto",
          lineHeight: "1.7"
        }}>
          AI-powered legal assistant for 500M+ urban citizens — gig workers, tenants, employees, women & seniors.
          Know your rights. Take action. In your language.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={onGetStarted}
            style={{
              padding: "16px 40px",
              borderRadius: "999px",
              border: "none",
              background: "linear-gradient(135deg, #FFD700, #B8860B)",
              color: darkText,
              fontSize: "17px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 4px 24px rgba(255,215,0,0.4)",
              letterSpacing: "0.5px"
            }}
          >
            ⚖️ Get Free Legal Help Now
          </button>
          <button
            onClick={onGetStarted}
            style={{
              padding: "16px 40px",
              borderRadius: "999px",
              border: "2px solid rgba(255,215,0,0.4)",
              backgroundColor: "transparent",
              color: goldBright,
              fontSize: "17px",
              fontWeight: "700",
              cursor: "pointer"
            }}
          >
            📄 Generate Documents
          </button>
        </div>

        {/* Stats Row */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "48px",
          marginTop: "60px",
          flexWrap: "wrap"
        }}>
          {[
            { number: "500M+", label: "Citizens We Serve" },
            { number: "5", label: "Indian Languages" },
            { number: "8+", label: "Laws Covered" },
            { number: "Free", label: "Always" },
          ].map(function(stat) {
            return (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{
                  fontSize: "32px",
                  fontWeight: "900",
                  color: goldBright,
                  lineHeight: "1"
                }}>
                  {stat.number}
                </div>
                <div style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.6)",
                  marginTop: "4px",
                  fontWeight: "500"
                }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ramesh Story */}
      <div style={{
        backgroundColor: goldPale,
        padding: "60px 32px",
        borderTop: "3px solid " + goldBorder,
        borderBottom: "3px solid " + goldBorder
      }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
          <div style={{
            display: "inline-block",
            backgroundColor: gold,
            color: "white",
            padding: "6px 18px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "24px",
            letterSpacing: "1px"
          }}>
            REAL STORY
          </div>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>👨‍💼</div>
          <h2 style={{
            fontSize: "26px",
            fontWeight: "800",
            color: darkText,
            marginBottom: "20px"
          }}>
            Meet Ramesh — Zomato Delivery Partner, Pune
          </h2>
          <div style={{
            backgroundColor: "white",
            borderRadius: "16px",
            padding: "28px",
            border: "1px solid " + goldBorder,
            boxShadow: "0 4px 20px rgba(184,134,11,0.1)",
            textAlign: "left"
          }}>
            <p style={{
              fontSize: "16px",
              color: darkText,
              lineHeight: "1.8",
              marginBottom: "16px"
            }}>
              Ramesh's Zomato account was deactivated without warning. He lost his only source of income overnight.
              He didn't know which law protected him. He couldn't afford a lawyer. He didn't know where to complain.
            </p>
            <p style={{
              fontSize: "16px",
              color: darkText,
              lineHeight: "1.8",
              marginBottom: "16px"
            }}>
              <strong style={{ color: gold }}>With NyayMitra</strong>, Ramesh typed his problem in Hindi.
              The AI instantly told him about the <strong>Code on Social Security 2020</strong>,
              generated a legal notice in the official Maharashtra format, and showed him exactly where to file a complaint.
            </p>
            <div style={{
              backgroundColor: goldPale,
              borderRadius: "10px",
              padding: "14px 18px",
              borderLeft: "4px solid " + goldBright,
              fontSize: "15px",
              color: lightText,
              fontWeight: "600",
              fontStyle: "italic"
            }}>
              "पहली बार लगा कि कानून मेरे लिए भी है।"
              <span style={{ display: "block", fontSize: "12px", fontWeight: "400", marginTop: "4px", color: "#999" }}>
                "For the first time, I felt the law was for me too."
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div style={{ padding: "60px 32px", backgroundColor: "#FFFDF0" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{
              display: "inline-block",
              backgroundColor: goldPale,
              border: "1px solid " + goldBorder,
              borderRadius: "999px",
              padding: "6px 18px",
              fontSize: "12px",
              color: gold,
              fontWeight: "700",
              marginBottom: "12px",
              letterSpacing: "1px"
            }}>
              HOW IT WORKS
            </div>
            <h2 style={{
              fontSize: "30px",
              fontWeight: "800",
              color: darkText
            }}>
              Justice in 3 Simple Steps
            </h2>
          </div>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              {
                step: "01",
                icon: "💬",
                title: "Describe Your Problem",
                desc: "Type or speak your legal issue in any Indian language. No legal jargon needed."
              },
              {
                step: "02",
                icon: "⚖️",
                title: "AI Finds Your Rights",
                desc: "NyayMitra identifies applicable laws, explains your rights, and gives an action plan."
              },
              {
                step: "03",
                icon: "📄",
                title: "Generate Documents",
                desc: "Download official Maharashtra-format legal documents ready to submit."
              }
            ].map(function(item) {
              return (
                <div key={item.step} style={{
                  flex: "1",
                  minWidth: "240px",
                  backgroundColor: "white",
                  borderRadius: "16px",
                  padding: "28px",
                  border: "1px solid " + goldBorder,
                  boxShadow: "0 4px 20px rgba(184,134,11,0.08)",
                  textAlign: "center",
                  position: "relative"
                }}>
                  <div style={{
                    position: "absolute",
                    top: "-14px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    backgroundColor: darkText,
                    color: goldBright,
                    fontSize: "12px",
                    fontWeight: "800",
                    padding: "4px 14px",
                    borderRadius: "999px",
                    letterSpacing: "1px"
                  }}>
                    STEP {item.step}
                  </div>
                  <div style={{ fontSize: "40px", marginBottom: "12px", marginTop: "8px" }}>
                    {item.icon}
                  </div>
                  <h3 style={{
                    fontSize: "16px",
                    fontWeight: "700",
                    color: darkText,
                    marginBottom: "8px"
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: "13px",
                    color: lightText,
                    lineHeight: "1.6"
                  }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Who We Help */}
      <div style={{
        backgroundColor: darkText,
        padding: "60px 32px"
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{
              display: "inline-block",
              backgroundColor: "rgba(255,215,0,0.15)",
              border: "1px solid rgba(255,215,0,0.3)",
              borderRadius: "999px",
              padding: "6px 18px",
              fontSize: "12px",
              color: goldBright,
              fontWeight: "700",
              marginBottom: "12px",
              letterSpacing: "1px"
            }}>
              WHO WE HELP
            </div>
            <h2 style={{
              fontSize: "30px",
              fontWeight: "800",
              color: "white"
            }}>
              Built For Every Urban Citizen
            </h2>
          </div>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "center"
          }}>
            {[
              { icon: "🛵", label: "Gig Workers", sub: "Zomato, Swiggy, Ola, Uber" },
              { icon: "🏠", label: "Tenants", sub: "Deposit & eviction issues" },
              { icon: "👷", label: "Laborers", sub: "Wage & salary disputes" },
              { icon: "👩", label: "Women", sub: "Harassment & safety rights" },
              { icon: "🛒", label: "Consumers", sub: "Fraud & defective products" },
              { icon: "👴", label: "Senior Citizens", sub: "Maintenance & property" },
              { icon: "🏪", label: "Small Vendors", sub: "License & permit issues" },
              { icon: "📋", label: "RTI Applicants", sub: "Government information" },
            ].map(function(person) {
              return (
                <div key={person.label} style={{
                  backgroundColor: "rgba(255,215,0,0.08)",
                  border: "1px solid rgba(255,215,0,0.2)",
                  borderRadius: "14px",
                  padding: "20px",
                  width: "160px",
                  textAlign: "center",
                  cursor: "pointer"
                }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>
                    {person.icon}
                  </div>
                  <div style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: goldBright,
                    marginBottom: "4px"
                  }}>
                    {person.label}
                  </div>
                  <div style={{
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.5)"
                  }}>
                    {person.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ padding: "60px 32px", backgroundColor: "#FFFDF0" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{
              display: "inline-block",
              backgroundColor: goldPale,
              border: "1px solid " + goldBorder,
              borderRadius: "999px",
              padding: "6px 18px",
              fontSize: "12px",
              color: gold,
              fontWeight: "700",
              marginBottom: "12px",
              letterSpacing: "1px"
            }}>
              FEATURES
            </div>
            <h2 style={{ fontSize: "30px", fontWeight: "800", color: darkText }}>
              Everything You Need
            </h2>
          </div>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
          }}>
            {[
              { icon: "🤖", title: "AI Legal Chatbot", desc: "Powered by Llama 3.3 — explains your rights instantly" },
              { icon: "🌐", title: "5 Indian Languages", desc: "Hindi, Marathi, Tamil, Bengali & English" },
              { icon: "🎤", title: "Voice Input", desc: "Speak your problem, no typing needed" },
              { icon: "📄", title: "Document Generator", desc: "Official Maharashtra format documents" },
              { icon: "📸", title: "Document Scanner", desc: "Upload any legal doc — AI explains it simply" },
              { icon: "🔍", title: "Law Finder", desc: "Search any Indian law instantly" },
              { icon: "📊", title: "Case Dashboard", desc: "Track all your legal matters in one place" },
              { icon: "🆓", title: "100% Free", desc: "No hidden charges, no subscriptions" },
            ].map(function(feature) {
              return (
                <div key={feature.title} style={{
                  backgroundColor: "white",
                  borderRadius: "14px",
                  padding: "24px",
                  width: "190px",
                  textAlign: "center",
                  border: "1px solid " + goldBorder,
                  boxShadow: "0 2px 12px rgba(184,134,11,0.06)"
                }}>
                  <div style={{ fontSize: "32px", marginBottom: "10px" }}>
                    {feature.icon}
                  </div>
                  <div style={{
                    fontSize: "14px",
                    fontWeight: "700",
                    color: darkText,
                    marginBottom: "6px"
                  }}>
                    {feature.title}
                  </div>
                  <div style={{ fontSize: "12px", color: lightText, lineHeight: "1.5" }}>
                    {feature.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Global Vision */}
      <div style={{
        background: "linear-gradient(135deg, #1a1400, #2d2200)",
        padding: "60px 32px",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div style={{ fontSize: "40px", marginBottom: "16px" }}>🌍</div>
          <h2 style={{
            fontSize: "30px",
            fontWeight: "800",
            color: "white",
            marginBottom: "16px"
          }}>
            From India to the World
          </h2>
          <p style={{
            fontSize: "16px",
            color: "rgba(255,255,255,0.7)",
            lineHeight: "1.8",
            marginBottom: "32px"
          }}>
            1.6 billion informal workers globally face the same justice gap.
            NyayMitra's country-agnostic legal layer can be adapted for Indonesia, Nigeria, Brazil and beyond.
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "32px",
            flexWrap: "wrap",
            marginBottom: "40px"
          }}>
            {["🇮🇳 India", "🇮🇩 Indonesia", "🇳🇬 Nigeria", "🇧🇷 Brazil"].map(function(country) {
              return (
                <span key={country} style={{
                  color: goldBright,
                  fontSize: "16px",
                  fontWeight: "600"
                }}>
                  {country}
                </span>
              );
            })}
          </div>
          <button
            onClick={onGetStarted}
            style={{
              padding: "18px 48px",
              borderRadius: "999px",
              border: "none",
              background: "linear-gradient(135deg, #FFD700, #B8860B)",
              color: darkText,
              fontSize: "18px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 4px 32px rgba(255,215,0,0.4)"
            }}
          >
            ⚖️ Start Your Legal Journey — Free
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        backgroundColor: "#0d0b00",
        padding: "24px 32px",
        textAlign: "center"
      }}>
        <span style={{ fontSize: "20px" }}>⚖️</span>
        <span style={{
          fontSize: "16px",
          fontWeight: "800",
          color: goldBright,
          marginLeft: "8px"  
        }}>
          NyayMitra
        </span>
        <p style={{
          fontSize: "12px",  
          color: "rgba(255,255,255,0.4)",
          marginTop: "8px"
        }}>
          न्याय मित्र — Justice Friend 
        </p>
      </div>

    </div>
  );
}

export default LandingPage;