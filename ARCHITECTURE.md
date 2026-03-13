# 🏗️ NYAYMITRA ARCHITECTURE & SYSTEM DESIGN

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER BROWSER (Client Side)                  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              React 19.2.4 Application                    │  │
│  │                 (Port 3000)                              │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │              App.js (Router)                     │   │  │
│  │  │                                                 │   │  │
│  │  │  Tab Navigation (6 Tabs):                       │   │  │
│  │  │  ├─ ⚖️ Legal Assistant (ChatBot)               │   │  │
│  │  │  ├─ 📄 Documents (DocumentGen)                 │   │  │
│  │  │  ├─ 🔍 Law Finder (LawFinder)                  │   │  │
│  │  │  ├─ 👨‍⚖️ Lawyers (LawyerMarketplace)           │   │  │
│  │  │  ├─ 📸 Doc Scanner (DocScanner)                │   │  │
│  │  │  └─ 📊 Dashboard (Dashboard)                   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                        │                                │  │
│  │  ┌────────────────────┴────────────────────────────┐   │  │
│  │  │                                                  │   │  │
│  │  ▼          Components Logic & Rendering            │   │  │
│  │  ┌─────────────────────────────────────────────┐   │   │  │
│  │  │  ChatBot.jsx                                │   │   │  │
│  │  │  ├─ useState: messages, input, language     │   │   │  │
│  │  │  ├─ Context: contextSelector.js             │   │   │  │
│  │  │  └─ API: /api/chat/analyze → LLM            │   │   │  │
│  │  ├─────────────────────────────────────────────┤   │   │  │
│  │  │  DocumentGen.jsx                            │   │   │  │
│  │  │  ├─ Form Data: RTI, Police, Consumer, etc.  │   │   │  │
│  │  │  ├─ Export: jsPDF → File Download           │   │   │  │
│  │  │  └─ Storage: localStorage                   │   │   │  │
│  │  ├─────────────────────────────────────────────┤   │   │  │
│  │  │  LawFinder.jsx                              │   │   │  │
│  │  │  ├─ Keywords: 9 Practice Areas              │   │   │  │
│  │  │  ├─ API: /api/chat/analyze → Law Details    │   │   │  │
│  │  │  └─ Data: legalData.json                    │   │   │  │
│  │  ├─────────────────────────────────────────────┤   │   │  │
│  │  │  LawyerMarketplace.jsx                      │   │   │  │
│  │  │  ├─ Data: 5 Sample Lawyers                  │   │   │  │
│  │  │  ├─ Filters: Specialization, Rate, Rating   │   │   │  │
│  │  │  ├─ Booking: Modal, Date, Time, Duration    │   │   │  │
│  │  │  └─ Storage: nyay_user_bookings            │   │   │  │
│  │  ├─────────────────────────────────────────────┤   │   │  │
│  │  │  DocScanner.jsx                             │   │   │  │
│  │  │  ├─ Input: Image Upload, Paste Text         │   │   │  │
│  │  │  ├─ OCR: Image → Text                       │   │   │  │
│  │  │  ├─ API: /api/chat/analyze → Analysis       │   │   │  │
│  │  │  └─ Output: Type, RedFlags, Rights, Action  │   │   │  │
│  │  ├─────────────────────────────────────────────┤   │   │  │
│  │  │  Dashboard.jsx                              │   │   │  │
│  │  │  ├─ Stats: Cases, Docs, Laws Accessed       │   │   │  │
│  │  │  ├─ Storage: nyaymitra_cases, _docs         │   │   │  │
│  │  │  └─ CRUD: View, Delete Cases & Docs         │   │   │  │
│  │  └─────────────────────────────────────────────┘   │   │  │
│  │                                                      │   │  │
│  │  ┌───────────────────────────────────────────┐   │   │  │
│  │  │         Utilities & Helpers                │   │   │  │
│  │  ├───────────────────────────────────────────┤   │   │  │
│  │  │  colors.js                                 │   │   │  │
│  │  │  ├─ gold, goldDark, goldPale              │   │   │  │
│  │  │  ├─ darkBg, darkText                      │   │   │  │
│  │  │  └─ goldBorder (All UI Colors)            │   │   │  │
│  │  ├───────────────────────────────────────────┤   │   │  │
│  │  │  contextSelector.js                        │   │   │  │
│  │  │  ├─ selectLegalContext()                  │   │   │  │
│  │  │  ├─ buildLegalContext()                   │   │   │  │
│  │  │  └─ detectCaseType()                      │   │   │  │
│  │  └───────────────────────────────────────────┘   │   │  │
│  │                                                      │   │  │
│  │  ┌──────────────────────────────────────────┐   │   │  │
│  │  │         Data Files                        │   │   │  │
│  │  ├──────────────────────────────────────────┤   │   │  │
│  │  │  legalData.json                           │   │   │  │
│  │  │  ├─ 9 Indian Laws                         │   │   │  │
│  │  │  ├─ Keywords for matching                 │   │   │  │
│  │  │  ├─ Rights, Procedures, Penalties         │   │   │  │
│  │  │  └─ Helplines, Time Limits                │   │   │  │
│  │  └──────────────────────────────────────────┘   │   │  │
│  └──────────────────────────────────────────────────────┘   │  │
│                                                             │  │
│  ┌──────────────────────────────────────────────────────┐  │  │
│  │         Browser LocalStorage (Persistence)           │  │  │
│  │                                                      │  │  │
│  │  Keys:                                               │  │  │
│  │  ├─ nyay_lawyers (Lawyer database)                 │  │  │
│  │  ├─ nyay_user_bookings (User bookings)             │  │  │
│  │  ├─ nyaymitra_cases (Cases history)                │  │  │
│  │  └─ nyaymitra_docs (Generated documents)           │  │  │
│  │                                                      │  │  │
│  │  Capacity: ~5MB per domain                          │  │  │
│  └──────────────────────────────────────────────────────┘  │  │
└─────────────────────────────────────────────────────────────┘  │
                              │
                              │ HTTP Fetch
                              │
                    ┌─────────▼──────────┐
                    │  External APIs     │
                    │  (LLM Services)    │
                    │                    │
                    │ /api/chat/analyze  │
                    │ (Powered by)       │
                    │ Claude/GPT or      │
                    │ Open Router API    │
                    └────────────────────┘
```

---

## Component Dependency Tree

```
App.js (Root)
├── LandingPage.jsx (Static Page)
├── Navbar.jsx (Navigation)
└── 6 Feature Components
    ├── ChatBot.jsx (AI Assistant)
    │   ├── contextSelector.js
    │   ├── legalData.json
    │   └── External: /api/chat/analyze
    │
    ├── DocumentGen.jsx (Generate Docs)
    │   ├── jsPDF library
    │   ├── legalData.json
    │   └── localStorage (Save)
    │
    ├── LawFinder.jsx (Search Laws)
    │   ├── legalData.json
    │   └── External: /api/chat/analyze
    │
    ├── LawyerMarketplace.jsx (Find Lawyers)
    │   └── localStorage (Load/Save)
    │
    ├── DocScanner.jsx (Scan Docs)
    │   ├── External: /api/chat/analyze (OCR+Analysis)
    │   └── localStorage (Optional Save)
    │
    └── Dashboard.jsx (User Profile)
        └── localStorage (Load/Save)

Shared Utilities:
├── colors.js (Color Constants)
├── contextSelector.js (Law Detection)
├── legalData.json (9 Laws Database)
└── React Hooks (useState, useEffect)
```

---

## Data Flow Diagrams

### 1. ChatBot Message Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    USER TYPES MESSAGE                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
        ┌─────────────────────────────────┐
        │  Check Legal Keywords           │
        │  (in ChatBot.jsx)                │
        └────────┬────────────────────────┘
                 │
         ┌───────┴────────┐
         │                │
    Legal Keyword     Non-Legal
         │                │
         ▼                ▼
    Continue      Reject + Info
         │          + Return
         │
         ▼
    ┌──────────────────────────────────┐
    │  selectLegalContext()             │
    │  (contextSelector.js)             │
    │  Scores message vs laws keywords  │
    └──────────┬───────────────────────┘
               │
               ▼
    ┌──────────────────────────────────┐
    │  buildLegalContext()              │
    │  Formats law details into prompt  │
    └──────────┬───────────────────────┘
               │
               ▼
    ┌──────────────────────────────────┐
    │  Fetch /api/chat/analyze         │
    │  Send to LLM with context        │
    │  Get AI response                  │
    └──────────┬───────────────────────┘
               │
               ▼
    ┌──────────────────────────────────┐
    │  Display Response                │
    │  Add to messages array           │
    │  Auto-scroll to bottom           │
    └──────────────────────────────────┘
```

### 2. Document Generation Flow

```
┌─────────────────────────────────────────────────────────────┐
│         USER SELECTS DOCUMENT TYPE (5 Types)                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
    ┌────────────────────────────────────────┐
    │  Fill Out Form                         │
    │  ├─ Name, Address, Phone              │
    │  ├─ Respondent Details                │
    │  ├─ Subject, Details                  │
    │  └─ Other Fields                      │
    └────────────┬────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │  Build Document Prompt                 │
    │  Using selected template               │
    │  With filled form data                 │
    └────────────┬────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │  Generate PDF with jsPDF               │
    │  ├─ Header (Law name, date)           │
    │  ├─ Body (Content)                    │
    │  └─ Footer (Signature)                │
    └────────────┬────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │  Save to localStorage                  │
    │  Create download link                  │
    │  Show success message                  │
    └────────────┬────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │  USER DOWNLOADS PDF                    │
    │  File saved to Downloads folder        │
    └────────────────────────────────────────┘
```

### 3. Lawyer Booking Flow

```
┌──────────────────────────────────────────────┐
│  USER CLICKS BROWSE LAWYERS TAB              │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  Load Lawyers from localStorage              │
│  If not found: Load 5 sample lawyers         │
│  Save to localStorage for future             │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  Display Lawyer Cards Grid                   │
│  ├─ Name, Experience, Bio                   │
│  ├─ Specializations, Rating                 │
│  ├─ Hourly Rate                             │
│  └─ "Book Now" Button                       │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  USER APPLIES FILTERS                        │
│  ├─ Specialization (Select)                 │
│  ├─ Max Hourly Rate (Slider)                │
│  └─ Minimum Rating (Select)                 │
│                                              │
│  Real-time Filtering:                        │
│  filteredLawyers = lawyers.filter()          │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  USER CLICKS "BOOK NOW" ON LAWYER            │
│  ├─ Store selected lawyer                   │
│  └─ Open booking modal                      │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  BOOKING MODAL FORM                          │
│  ├─ Date Input (date picker)                │
│  ├─ Time Input (time picker)                │
│  ├─ Duration Input (30-120 mins)            │
│  └─ Description (text area)                 │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  CALCULATE COST                              │
│  Cost = hourlyRate × (duration / 60)         │
│  Display: "Total Cost: ₹{amount}"            │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  USER CONFIRMS BOOKING                       │
│  Click "Confirm Booking"                     │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  SAVE TO localStorage.nyay_user_bookings    │
│  ├─ Booking ID, Lawyer ID                   │
│  ├─ Date, Time, Duration                    │
│  ├─ Total Cost, Status                      │
│  └─ Created At timestamp                    │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  SHOW SUCCESS MESSAGE                        │
│  "Booking confirmed!"                        │
│  Close modal                                  │
│  Refresh bookings list                       │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  USER VIEWS "MY BOOKINGS"                    │
│  ├─ All booked consultations                │
│  ├─ Status (Pending, Confirmed, Completed)  │
│  ├─ Lawyer name, date, time                 │
│  └─ Cancel button                           │
└──────────────────────────────────────────────┘
```

### 4. Document Scanner Flow

```
┌──────────────────────────────────────────────┐
│  USER UPLOADS DOCUMENT (3 Methods)           │
│  ├─ File upload (JPG/PNG, <5MB)             │
│  ├─ Drag and drop                           │
│  └─ Paste text directly                     │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  PREVIEW IMAGE/TEXT                          │
│  ├─ Show image preview                      │
│  ├─ Show pasted text                        │
│  └─ "Analyze" button enabled                │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  CALL /api/chat/analyze                     │
│  Method: POST with:                          │
│  ├─ Image (for OCR)                         │
│  ├─ Text (raw or extracted)                 │
│  └─ System prompt (Analysis rules)          │
│                                              │
│  LLM Returns:                                │
│  ├─ Document Type                           │
│  ├─ Summary                                 │
│  ├─ Key Points                              │
│  ├─ Red Flags                               │
│  ├─ Your Rights                             │
│  ├─ Action Required                         │
│  ├─ Urgency Level                           │
│  ├─ Applicable Law                          │
│  ├─ Important Dates                         │
│  └─ Money Involved                          │
└────────────┬─────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────┐
│  DISPLAY ANALYSIS RESULTS                    │
│  ├─ Well-formatted JSON response            │
│  ├─ Color-coded severity (red flags)        │
│  ├─ Highlighted action items                │
│  └─ Copy/Share buttons                      │
└──────────────────────────────────────────────┘
```

---

## State Management Pattern

### ChatBot Component Example
```javascript
useState Hooks:
├── input (string)           // Current message typing
├── loading (boolean)        // AI is thinking?
├── language (string)        // Selected language
├── listening (boolean)      // Voice recording?
└── messages (array)         // Chat history
    └── Each: { role, content }

useEffect Hooks:
├── Auto-scroll to bottom on new messages
└── Initialize speech recognition

Functions:
├── sendMessage()            // Process user input
├── scanImage()              // OCR image upload
└── setupSpeechRecognition() // Voice input
```

### LawyerMarketplace Component Example
```javascript
useState Hooks:
├── activeTab (string)           // "browse" | "myBookings"
├── lawyers (array)              // All lawyer profiles
├── filteredLawyers (array)      // After applying filters
├── searchFilters (object)       // Current filter values
│   ├── specialization (string)
│   ├── maxRate (number)
│   └── minRating (number)
├── selectedLawyer (object)      // For booking modal
├── showBookingModal (boolean)   // Modal open?
├── bookingData (object)         // Form data
│   ├── date (string)
│   ├── time (string)
│   ├── duration (number)
│   └── description (string)
└── userBookings (array)         // User's bookings

useEffect Hooks:
├── Load lawyers on mount
├── Load user bookings on mount
└── Filter lawyers when filters/lawyers change

Functions:
├── loadLawyers()            // From localStorage or sample
├── loadUserBookings()       // From localStorage
├── handleBooking()          // Save new booking
├── handleCancel()           // Delete booking
└── handleFilter()           // Apply filters
```

---

## API Integration Pattern

### External API Usage
```javascript
// Pattern used in multiple components
fetch("/api/chat/analyze", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "meta-llama/...",      // (Optional)
    max_tokens: 1500,              // Token limit
    messages: [
      {
        role: "system",
        content: "System prompt with rules"
      },
      {
        role: "user",
        content: "User query or document text"
      }
    ]
  })
})
.then(res => res.json())
.then(data => {
  const response = data.choices[0].message.content;
  // Process response...
})
.catch(error => {
  // Handle error...
});
```

---

## Local Storage Schema

### Key Structure
```
nyay_lawyers: {
  "id": 1,
  "name": "Advocate Name",
  "email": "email@example.com",
  "phone": "9876543210",
  "experience": 10,
  "specializations": ["Law1", "Law2"],
  "hourlyRate": 1500,
  "rating": 4.8,
  "reviews": 24,
  "bio": "Bio text"
}

nyay_user_bookings: {
  "id": 1234567890,
  "lawyerId": 1,
  "lawyerName": "Advocate Name",
  "date": "2026-03-20",
  "time": "10:00",
  "duration": 60,
  "description": "Case details",
  "status": "pending",
  "totalCost": 1500,
  "createdAt": "2026-03-13T10:30:00Z"
}

nyaymitra_cases: {
  "id": 1,
  "type": "Consumer Rights",
  "title": "Case title",
  "status": "Active",
  "date": "2026-03-13",
  "details": "Case details"
}

nyaymitra_docs: {
  "id": 1,
  "type": "rti",
  "title": "RTI Application",
  "content": "Document HTML",
  "createdAt": "2026-03-13"
}
```

---

## Error Handling & Edge Cases

### Handled Scenarios
```
1. Empty Input Messages
   └─ Validation before sending

2. Non-Legal Queries
   └─ Filtered and rejected with info

3. API Failures
   └─ User sees error message
   └─ Can retry

4. Large File Uploads
   └─ File size validation (<5MB)
   └─ File type validation (JPG/PNG)

5. Missing Data
   └─ Load sample data
   └─ Fallback to defaults

6. LocalStorage Full
   └─ May fail silently
   └─ User data not saved

7. Browser Unsupported
   └─ Speech recognition fallback
   └─ Graceful degradation
```

---

## Performance Optimization

### Current Optimizations
```
1. Functional Components
   └─ Lighter than class components

2. React Hooks
   └─ Efficient state updates

3. LocalStorage
   └─ No network latency
   └─ Instant load/save

4. CSS-in-JS
   └─ No extra CSS files
   └─ Scoped to components

5. Conditional Rendering
   └─ Only render active tab
   └─ Modal only when needed

6. Event Delegation
   └─ Map over arrays efficiently
   └─ Use keys for lists
```

### Possible Optimizations
```
1. Code Splitting
   └─ Lazy load components
   └─ Split per route

2. Memoization
   └─ useMemo for expensive computations
   └─ useCallback for event handlers

3. Virtual Scrolling
   └─ For large lawyer lists
   └─ If data grows large

4. Service Workers
   └─ Offline support
   └─ PWA capabilities

5. Image Optimization
   └─ Lazy load images
   └─ Compress lawyer photos
```

---

## Security Considerations

### Current Security Measures
```
1. Input Validation
   └─ Legal keyword filtering
   └─ File type/size validation

2. No Authentication
   └─ Client-side only
   └─ No sensitive data transmission

3. LocalStorage Usage
   └─ Data stays on device
   └─ No server exposure

4. API Calls
   └─ Public endpoints only
   └─ No credentials sent
```

### Security Improvements (Future)
```
1. Add User Authentication
   └─ Login/Signup system
   └─ JWT tokens

2. Backend Validation
   └─ Server-side checks
   └─ Database security

3. Encryption
   └─ Sensitive data at rest
   └─ HTTPS for transit

4. Rate Limiting
   └─ Prevent API abuse
   └─ DDoS protection

5. Data Privacy
   └─ GDPR compliance
   └─ Data deletion
```

---

This architecture provides a **robust, scalable foundation** for the NyayMitra platform with clear separation of concerns and extensibility for future features.
