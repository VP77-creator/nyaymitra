# 🏛️ NyayMitra - Legal Assistance Platform

A comprehensive digital platform connecting clients with legal professionals, featuring AI-powered document generation, intelligent case matching, and a modern lawyer marketplace.

## 🚀 Features

### 🔐 **User Authentication**
- Secure user registration and login with JWT authentication
- Role-based access control (Client, Lawyer, Admin)
- Password encryption with bcryptjs
- Token-based session management

### ⚖️ **Lawyer Marketplace**
- Browse and filter available lawyers
- View lawyer profiles, specializations, and ratings
- Book consultations with real-time availability
- Rating and review system

### 📋 **Case Management**
- Create and track legal cases
- Assign cases to lawyers
- Case status tracking (open, in-progress, closed, resolved)
- Document attachment and management

### 🤖 **AI ChatBot**
- Intelligent legal assistance chatbot
- Context-aware responses for different case types
- Multi-language support
- Conversation history tracking

### 📄 **Document Generator**
- Automated legal document generation
- Template-based document creation
- Support for multiple document types:
  - RTI (Right to Information) applications
  - Police complaint documents
  - Consumer dispute forms
  - Landlord-tenant agreements
  - Employment-related documents

### 💳 **Payment Integration**
- Secure payment processing
- Transaction tracking
- Booking confirmations

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI framework
- **JavaScript (ES6+)** - Core language
- **CSS3** - Styling and responsive design
- **Context API** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Database
- **PostgreSQL 18**
- 12 tables for comprehensive data management:
  - users, lawyer_profiles, cases, bookings
  - documents, chat_history, reviews, payments
  - transactions, audit_log, email_logs, lawyers

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**
- **Git**

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/nyaymitra.git
cd nyaymitra
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

### 4. Configure Database

Create a PostgreSQL database:
```sql
CREATE DATABASE nyaymitra_db;
```

Load the schema:
```bash
cd backend
$env:PGPASSWORD="your_password"
psql -U postgres -h localhost -d nyaymitra_db -f schema.sql
cd ..
```

### 5. Configure Environment Variables

**Frontend (.env)**:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GROK_API_KEY=your_api_key
```

**Backend (.env)**:
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nyaymitra_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key-change-this
API_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
```

## 🚀 Running the Application

### Terminal 1: Start Backend
```bash
cd backend
node server.js
```
Backend will run on: **http://localhost:5000**

### Terminal 2: Start Frontend
```bash
$env:PORT=3000
npm start
```
Frontend will run on: **http://localhost:3000**

## 📝 Demo Credentials

Test the application with these pre-created accounts:

| Email | Password | Role |
|-------|----------|------|
| amit.joshi@email.com | password123 | Client |
| rajesh.kumar@lawyers.in | password123 | Lawyer |
| priya.sharma@lawyers.in | password123 | Lawyer |
| arjun.patel@lawyers.in | password123 | Lawyer |
| admin@nyaymitra.com | password123 | Admin |

## 📚 Project Structure

```
nyaymitra/
├── public/                 # Static files
├── src/
│   ├── components/        # React components
│   │   ├── ChatBot.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DocScanner.jsx
│   │   ├── DocumentGen.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LawFinder.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── Navbar.jsx
│   ├── context/           # State management
│   │   └── AuthContext.jsx
│   ├── data/              # Static data
│   │   └── legalData.json
│   ├── App.js
│   └── index.js
├── backend/
│   ├── config/            # Configuration files
│   │   └── database.js
│   ├── middleware/        # Express middleware
│   │   └── auth.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── lawyers.js
│   │   ├── bookings.js
│   │   ├── users.js
│   │   ├── documents.js
│   │   └── payments.js
│   ├── server.js
│   ├── schema.sql
│   ├── .env
│   └── package.json
├── .env
├── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/change-password` - Change password

### Lawyers
- `GET /api/lawyers` - Get all lawyers
- `GET /api/lawyers/:id` - Get lawyer details

### Cases
- `POST /api/cases` - Create new case
- `GET /api/cases` - Get user's cases
- `PUT /api/cases/:id` - Update case

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user's bookings

### Documents
- `POST /api/documents` - Upload document
- `GET /api/documents` - Get user's documents

## 🗄️ Database Schema

The application uses 12 tables:

1. **users** - User accounts and profiles
2. **lawyer_profiles** - Extended lawyer information
3. **cases** - Legal case management
4. **bookings** - Consultation bookings
5. **documents** - Legal documents storage
6. **chat_history** - ChatBot conversation logs
7. **reviews** - Lawyer ratings and reviews
8. **payments** - Payment transactions
9. **transactions** - Additional transaction tracking
10. **lawyers** - Lawyer directory
11. **audit_log** - System audit logs
12. **email_logs** - Email delivery tracking

## 🔐 Security Features

- JWT-based authentication
- bcryptjs password hashing (10 salt rounds)
- CORS configuration for safe cross-origin requests
- Helmet.js for HTTP header security
- SQL injection prevention with parameterized queries
- Role-based access control (RBAC)

## 📊 Monitoring Database

### Using Command Line
```bash
$env:PGPASSWORD="your_password"
psql -U postgres -h localhost -d nyaymitra_db
```

### Using Watch Script
```bash
cd backend
node watch-database.js
```

### Using DBeaver
Download DBeaver Community and connect to:
- Host: localhost
- Port: 5432
- Database: nyaymitra_db

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process using port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
```

### Database Connection Error
- Ensure PostgreSQL is running
- Check credentials in `.env`
- Verify database exists

### Frontend API Errors
- Ensure backend is running on port 5000
- Check CORS settings in backend
- Verify .env file has correct API_URL

## 📈 Future Enhancements

- [ ] Video consultation feature
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Advanced case analytics
- [ ] Blockchain verification for documents
- [ ] Multi-language support expansion
- [ ] Machine learning for case matching

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please reach out to the development team.

---

**Made with ❤️ for accessible legal assistance**
