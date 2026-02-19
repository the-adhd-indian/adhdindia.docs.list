-- ADHD Docs List Database Schema - Phase 1 (Simplified MVP)
-- PostgreSQL / Supabase

-- Enable UUID extension (already enabled in Supabase by default)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLE: cities
-- Stores list of cities where mental health professionals are available
-- ============================================================================
CREATE TABLE cities (
  id VARCHAR(10) PRIMARY KEY,  -- CTY001, CTY002, etc.
  name VARCHAR(100) NOT NULL UNIQUE,
  aliases VARCHAR(100)[],  -- e.g., ['Bombay' for Mumbai]
  state VARCHAR(100),
  country VARCHAR(50) DEFAULT 'India',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  verified_by VARCHAR(10),  -- ADM001 (for Phase 2)\
  verification_notes TEXT
);


-- ============================================================================
-- TABLE: professionals
-- Core table storing all info of therapists, psychologists, psychiatrists, etc.
-- ============================================================================
CREATE TABLE professionals (
  -- Primary identification
  id VARCHAR(200) PRIMARY KEY,  -- MHP001, MHP002, etc.
  mhp_id varchar(50) UNIQUE,  -- Unique external ID if any (for Phase 2)
  
  prefix VARCHAR(10),  -- Dr., Mr., Ms., etc.
  first_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  last_name VARCHAR(100) NOT NULL,
  full_name VARCHAR(255) NOT NULL,  -- Denormalized for easy search/display

  -- SEO & slug
  slug TEXT UNIQUE,  -- e.g., "dr-sarah-johnson-mumbai"
  meta_description TEXT,
  
  -- Filter fields
  profession VARCHAR(100) NOT NULL,  -- Psychiatrist, Psychologist, Therapist, etc.
  mode VARCHAR(50)[] NOT NULL,  -- e.g., 'Online', 'Offline'
  city_id VARCHAR(10) REFERENCES cities(id),

  -- Filler details
  added_by VARCHAR(100) NOT NULL
  added_by_id VARCHAR(10) NOT NULL,
  added_by_city_id VARCHAR(10) NOT NULL,

  -- Specialist Tags
  profession_tags VARCHAR(50)[],  
  approach_tags VARCHAR(50)[],
  modality_tags VARCHAR(50)[],
  focus_area_tags VARCHAR(50)[],
  target_group_tags VARCHAR(50)[],

  -- Address
  address1 TEXT,
  address2 TEXT,
  address3 TEXT,
  pincode VARCHAR(20),

  -- Contact information
  contact_number VARCHAR(20),
  contact_whatsapp VARCHAR(20),
  contact_email VARCHAR(255),
  
  -- Online Contact Info
  online_platforms VARCHAR(100)[],  -- e.g., 'Zoom', 'Google Meet'
  online_website_url TEXT,
  online_instagram_url TEXT,
  online_notes TEXT,
  offline_booking_methods VARCHAR(100)[],  -- e.g., 'Visit Cinic', 'Call Reception', 'Visit Hospital'
  
  -- Charges & fees
  consultation_fee_min DECIMAL(10,2),
  consultation_fee_max DECIMAL(10,2),
  consultation_charges DECIMAL(10,2),
  charges_notes TEXT,
  diagnosis_charges DECIMAL(10,2),
  diagnosis_notes TEXT,

  
  -- ADHD Related Info
  adhd_diagnosis_type TEXT CHECK (adhd_diagnosis_type IN 
  ('Yes, they conduct standardised tests to diagnose ADHD', 
   'Yes, but they only do a provisional diagnosis of ADHD (They write it on the prescription.)', 
    "No, they don't do ADHD diagnosis.", 
    'Unsure',
    NULL
  )), -- e.g., Yes-Standardized, Yes-Provisional, No, Unsure
  prescribes_stimulants TEXT,
  
  -- Ratings & reviews
  average_rating DECIMAL(3,2) DEFAULT 0.00,
  review_count INTEGER DEFAULT 0,
  
  -- Metadata
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  status VARCHAR(20) DEFAULT 'active',  -- active, inactive, pending
  added_by VARCHAR(10),  -- USR001 or ADM001 (for Phase 2)
  verified_by VARCHAR(10),  -- ADM001 (for Phase 2)
  
  
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_verified_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================================
-- INDEXES for better query performance
-- ============================================================================

-- Index for city-based searches
CREATE INDEX idx_mhp_city ON mental_health_professionals(city_id);

-- Index for profession filtering
CREATE INDEX idx_mhp_profession ON mental_health_professionals(profession);

-- Index for ADHD-friendly filtering
CREATE INDEX idx_mhp_adhd_friendly ON mental_health_professionals(adhd_friendly);

-- Index for active/verified status
CREATE INDEX idx_mhp_status ON mental_health_professionals(is_active, is_verified);

-- GIN index for array searches (specializations)
CREATE INDEX idx_mhp_specializations ON mental_health_professionals USING GIN(specialization_tags);

-- Index for slug-based lookups
CREATE INDEX idx_mhp_slug ON mental_health_professionals(slug);

-- ============================================================================
-- TRIGGERS for automatic timestamp updates
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to cities
CREATE TRIGGER update_cities_updated_at
BEFORE UPDATE ON cities
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to specialist_tags
CREATE TRIGGER update_specialist_tags_updated_at
BEFORE UPDATE ON specialist_tags
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to mental_health_professionals
CREATE TRIGGER update_mhp_updated_at
BEFORE UPDATE ON mental_health_professionals
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) - Basic setup
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE specialist_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE mental_health_professionals ENABLE ROW LEVEL SECURITY;

-- Policy: Everyone can read active records
CREATE POLICY "Allow public read access to active cities"
ON cities FOR SELECT
USING (is_active = true);

CREATE POLICY "Allow public read access to active tags"
ON specialist_tags FOR SELECT
USING (is_active = true);

CREATE POLICY "Allow public read access to active verified MHPs"
ON mental_health_professionals FOR SELECT
USING (is_active = true AND is_verified = true);

-- ============================================================================
-- INITIAL SEED DATA - Major Indian Cities
-- ============================================================================

INSERT INTO cities (id, name, state) VALUES
('CTY001', 'Mumbai', 'Maharashtra'),
('CTY002', 'Delhi', 'Delhi'),
('CTY003', 'Bangalore', 'Karnataka'),
('CTY004', 'Chennai', 'Tamil Nadu'),
('CTY005', 'Kolkata', 'West Bengal'),
('CTY006', 'Hyderabad', 'Telangana'),
('CTY007', 'Pune', 'Maharashtra'),
('CTY008', 'Ahmedabad', 'Gujarat'),
('CTY009', 'Gurgaon', 'Haryana'),
('CTY010', 'Noida', 'Uttar Pradesh');

-- ============================================================================
-- INITIAL SEED DATA - Specialist Tags
-- ============================================================================

INSERT INTO specialist_tags (id, name, category) VALUES
-- Conditions
('TAG001', 'ADHD', 'condition'),
('TAG002', 'Anxiety', 'condition'),
('TAG003', 'Depression', 'condition'),
('TAG004', 'OCD', 'condition'),
('TAG005', 'Autism', 'condition'),
('TAG006', 'Bipolar Disorder', 'condition'),

-- Therapy Types
('TAG007', 'CBT', 'therapy-type'),
('TAG008', 'DBT', 'therapy-type'),
('TAG009', 'Psychotherapy', 'therapy-type'),
('TAG010', 'Family Therapy', 'therapy-type'),
('TAG011', 'Couples Therapy', 'therapy-type'),

-- Age Groups
('TAG012', 'Child Psychology', 'age-group'),
('TAG013', 'Adolescent Care', 'age-group'),
('TAG014', 'Adult Care', 'age-group'),

-- Other Specializations
('TAG015', 'Stress Management', 'specialization'),
('TAG016', 'Career Counseling', 'specialization'),
('TAG017', 'Relationship Issues', 'specialization'),
('TAG018', 'Trauma Therapy', 'specialization'),
('TAG019', 'Addiction', 'specialization'),
('TAG020', 'Sleep Disorders', 'specialization');

-- ============================================================================
-- HELPFUL QUERIES for admins
-- ============================================================================

-- Get all MHPs in a specific city
-- SELECT * FROM mental_health_professionals WHERE city_id = 'CTY001';

-- Get all MHPs with ADHD specialization
-- SELECT * FROM mental_health_professionals WHERE 'TAG001' = ANY(specialization_tags);

-- Get MHPs with online consultation
-- SELECT * FROM mental_health_professionals WHERE 'Online' = ANY(consultation_mode);

-- ============================================================================
-- NOTES FOR PHASE 2 & 3
-- ============================================================================

-- Phase 2 will add:
-- - users table (for user authentication)
-- - reviews table (for user reviews)
-- - mhp_submissions table (for user-submitted professionals)
-- - admins table (for admin management)

-- Phase 3 will add:
-- - mhp_audit table (for tracking changes)
-- - updates_features table (for user-reported updates)
-- - contact_messages table (for contact form submissions)
