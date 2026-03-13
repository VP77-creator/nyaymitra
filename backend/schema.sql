-- =====================================================
-- NYAYMITRA DATABASE SCHEMA
-- PostgreSQL 12+
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  user_type VARCHAR(50) DEFAULT 'client', -- 'client', 'lawyer', 'admin'
  profile_picture VARCHAR(500),
  bio TEXT,
  location VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_user_type ON users(user_type);

-- =====================================================
-- 2. LAWYER_PROFILES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS lawyer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  bar_council VARCHAR(255),
  license_number VARCHAR(100) UNIQUE,
  years_experience INT DEFAULT 0,
  hourly_rate DECIMAL(10, 2) DEFAULT 1500,
  bio TEXT,
  specializations TEXT[], -- Array of specializations
  education TEXT[], -- Array of educational qualifications
  verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INT DEFAULT 0,
  total_cases INT DEFAULT 0,
  available_slots INT DEFAULT 10,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_lawyer_profiles_user_id ON lawyer_profiles(user_id);
CREATE INDEX idx_lawyer_profiles_verified ON lawyer_profiles(verified);
CREATE INDEX idx_lawyer_profiles_rating ON lawyer_profiles(rating);

-- =====================================================
-- 3. CASES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS cases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lawyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  case_type VARCHAR(100), -- Consumer, Landlord, Labor, etc.
  status VARCHAR(50) DEFAULT 'open', -- open, in_progress, closed, resolved
  priority VARCHAR(50) DEFAULT 'normal', -- low, normal, high, urgent
  amount_involved DECIMAL(15, 2),
  court_name VARCHAR(255),
  case_number VARCHAR(100),
  documents TEXT[], -- Array of document IDs
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_cases_user_id ON cases(user_id);
CREATE INDEX idx_cases_lawyer_id ON cases(lawyer_id);
CREATE INDEX idx_cases_status ON cases(status);
CREATE INDEX idx_cases_case_type ON cases(case_type);

-- =====================================================
-- 4. BOOKINGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lawyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  duration_hours INT DEFAULT 1,
  total_cost DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'pending', -- pending, confirmed, completed, cancelled
  case_id UUID REFERENCES cases(id) ON DELETE SET NULL,
  notes TEXT,
  rating INT,
  review TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_lawyer_id ON bookings(lawyer_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_booking_date ON bookings(booking_date);

-- =====================================================
-- 5. DOCUMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  case_id UUID REFERENCES cases(id) ON DELETE SET NULL,
  title VARCHAR(500) NOT NULL,
  document_type VARCHAR(100), -- RTI, Police, Consumer, Landlord, Employer
  content TEXT NOT NULL,
  file_url VARCHAR(500),
  status VARCHAR(50) DEFAULT 'draft', -- draft, submitted, accepted, rejected
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_documents_user_id ON documents(user_id);
CREATE INDEX idx_documents_case_id ON documents(case_id);
CREATE INDEX idx_documents_document_type ON documents(document_type);

-- =====================================================
-- 6. CHAT_HISTORY TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS chat_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  response TEXT,
  message_type VARCHAR(50), -- user, assistant, system
  language VARCHAR(10) DEFAULT 'en',
  context VARCHAR(100), -- Consumer, Labor, etc.
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chat_history_user_id ON chat_history(user_id);
CREATE INDEX idx_chat_history_created_at ON chat_history(created_at);

-- =====================================================
-- 7. REVIEWS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reviewer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lawyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  booking_id UUID UNIQUE REFERENCES bookings(id) ON DELETE SET NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reviews_lawyer_id ON reviews(lawyer_id);
CREATE INDEX idx_reviews_reviewer_id ON reviews(reviewer_id);

-- =====================================================
-- 8. PAYMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  amount DECIMAL(15, 2) NOT NULL,
  payment_method VARCHAR(50), -- card, upi, netbanking, wallet
  payment_status VARCHAR(50) DEFAULT 'pending', -- pending, completed, failed, refunded
  transaction_id VARCHAR(255) UNIQUE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_payment_status ON payments(payment_status);

-- =====================================================
-- 9. AUDIT_LOG TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(255) NOT NULL,
  resource_type VARCHAR(100),
  resource_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_log_user_id ON audit_log(user_id);
CREATE INDEX idx_audit_log_created_at ON audit_log(created_at);

-- =====================================================
-- INSERT SAMPLE DATA
-- =====================================================

-- Sample lawyers
INSERT INTO users (name, email, password, phone, user_type, bio, location)
VALUES 
(
  'Rajesh Kumar',
  'rajesh.kumar@lawyers.in',
  '$2a$10$N9qo8uLOickgx2ZMRZoHy.I3YVzz1jLTQtyF28sI9yf8SXHZ5W0Wy', -- password: password123
  '+91-9876543210',
  'lawyer',
  'Experienced in labor law and contract disputes',
  'Mumbai, Maharashtra'
),
(
  'Priya Sharma',
  'priya.sharma@lawyers.in',
  '$2a$10$N9qo8uLOickgx2ZMRZoHy.I3YVzz1jLTQtyF28sI9yf8SXHZ5W0Wy',
  '+91-9876543211',
  'lawyer',
  'Expert in tenant rights and property law',
  'Delhi, India'
),
(
  'Arjun Patel',
  'arjun.patel@lawyers.in',
  '$2a$10$N9qo8uLOickgx2ZMRZoHy.I3YVzz1jLTQtyF28sI9yf8SXHZ5W0Wy',
  '+91-9876543212',
  'lawyer',
  'Criminal law specialist and women rights advocate',
  'Bangalore, Karnataka'
);

-- Sample clients
INSERT INTO users (name, email, password, phone, user_type, bio, location)
VALUES 
(
  'Amit Joshi',
  'amit.joshi@email.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoHy.I3YVzz1jLTQtyF28sI9yf8SXHZ5W0Wy',
  '+91-9123456789',
  'client',
  'Looking for legal assistance',
  'Pune, Maharashtra'
);

-- Create admin user
INSERT INTO users (name, email, password, phone, user_type)
VALUES 
(
  'Admin User',
  'admin@nyaymitra.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoHy.I3YVzz1jLTQtyF28sI9yf8SXHZ5W0Wy',
  '+91-9999999999',
  'admin'
);

-- =====================================================
-- END OF SCHEMA
-- =====================================================
