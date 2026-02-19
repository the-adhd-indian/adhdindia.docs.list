-- ========================================
-- ENABLE EXTENSIONS
-- ========================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ========================================
-- HELPER FUNCTIONS
-- ========================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_slug(text_input TEXT)
RETURNS TEXT AS $$
BEGIN
    RETURN LOWER(
        REGEXP_REPLACE(
            REGEXP_REPLACE(text_input, '[^a-zA-Z0-9\s-]', '', 'g'),
            '\s+', '-', 'g'
        )
    );
END;
$$ LANGUAGE plpgsql;

-- Table Sequential ID generator

CREATE OR REPLACE FUNCTION generate_sequential_id(
  prefix TEXT,
  table_name TEXT,
  id_column TEXT DEFAULT 'id'
)
RETURNS TEXT AS $$
DECLARE
  next_number INTEGER;
  formatted_id TEXT;
BEGIN
  -- Get the current max ID number for this prefix
  EXECUTE format(
    'SELECT COALESCE(MAX(CAST(SUBSTRING(%I FROM ''^[A-Z]+(\d+)$'') AS INTEGER)), 0) + 1 FROM %I WHERE %I LIKE $1',
    id_column,
    table_name,
    id_column
  ) INTO next_number USING prefix || '%';
  
  -- Format with leading zeros (3 digits minimum)
  formatted_id := prefix || LPAD(next_number::TEXT, 3, '0');
  
  RETURN formatted_id;
END;
$$ LANGUAGE plpgsql;



-- ========================================
-- TABLE 1: CITIES
-- ========================================
CREATE TABLE cities (
  id SERIAL PRIMARY KEY,
  city_id TEXT UNIQUE NOT NULL DEFAULT generate_sequential_id('CTY', 'cities', 'city_id'),
  slug TEXT UNIQUE,
  name TEXT NOT NULL,
  state TEXT,
  country TEXT DEFAULT 'India',
  aliases TEXT[],
  
  -- MHP counts (cached for performance)
  mhp_count INTEGER DEFAULT 0,
  psychiatrist_count INTEGER DEFAULT 0,
  therapist_count INTEGER DEFAULT 0,
  coach_count INTEGER DEFAULT 0,
  

  -- Display & status
  display_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CONSTRAINT cities_unique_location UNIQUE (LOWER(name), LOWER(state), LOWER(country))
);

-- ========================================
-- TABLE 2: SPECIALIST TAGS
-- ========================================
CREATE TABLE specialist_tags (
  id SERIAL PRIMARY KEY,
  specialist_tag_id TEXT UNIQUE NOT NULL DEFAULT generate_sequential_id('STG', 'specialist_tags', 'specialist_tag_id'),
  slug TEXT UNIQUE,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  category TEXT,
  icon TEXT,
  display_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- TABLE 3: MENTAL HEALTH PROFESSIONALS
-- ========================================
CREATE TABLE mental_health_professionals (
  -- Identity
  id BIGSERIAL PRIMARY KEY,
  mhp_id TEXT UNIQUE NOT NULL DEFAULT generate_sequential_id('MHP', 'mental_health_professionals', 'mhp_id'),
  slug TEXT UNIQUE NOT NULL,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  submitted_at TIMESTAMPTZ,
  form_timestamp TIMESTAMPTZ,
  
  -- Submitter info
  submitted_by_name TEXT,
  submitted_by_city TEXT,
  submitted_by_email TEXT,
  submitted_by_phone TEXT,
  submitted_by_whatsapp TEXT,
  submitted_by_username TEXT,
  submitted_by_user_platform TEXT
  submitted_by_user_id UUID REFERENCES auth.users(id),
  submission_notes TEXT,
  
  -- MHP identity
  name_prefix TEXT,
  first_name TEXT NOT NULL,
  middle_name TEXT,
  last_name TEXT NOT NULL,
  credentials TEXT,
  
  -- Professional classification
  profession TEXT NOT NULL,
  CHECK (profession IN ('Psychiatrist', 'Therapist', 'Coach', 'Other')),
  profession_tags TEXT[],
  specialist_tags TEXT[],
  
  -- Location
  city TEXT NOT NULL,
  city_id INTEGER REFERENCES cities(id) ON DELETE SET NULL,
  state TEXT,
  country TEXT DEFAULT 'India',
  address_line_1 TEXT,
  address_line_2 TEXT,
  address_line_3 TEXT,
  
  -- Contact
  contact_phone TEXT,
  contact_email TEXT,
  contact_whatsapp TEXT,
  website TEXT,
  
  -- Consultation modes
  consultation_modes TEXT[] NOT NULL,
  CHECK (array_length(consultation_modes, 1) > 0),
  online_platforms TEXT[],
  online_notes TEXT,
  offline_booking_method TEXT[],
  offline_notes TEXT,
  
  -- Consultation charges
  consultation_fee_min INTEGER,
  consultation_fee_max INTEGER,
  consultation_fee_currency TEXT DEFAULT 'INR',
  consultation_fee_notes TEXT,
  
  -- ADHD diagnosis
  adhd_diagnosis_type TEXT,
  CHECK (adhd_diagnosis_type IN (
    "Don't Know",
    'No - Does not diagnose ADHD',
    'Yes - Provisional diagnosis only',
    'Yes - Standardized ADHD tests'
  )),
  diagnosis_fee_min INTEGER,
  diagnosis_fee_max INTEGER,
  diagnosis_notes TEXT,
  accepts_previous_diagnosis TEXT,
  CHECK (accepts_previous_diagnosis IN (
    "Don't Know",
    'No',
    'Yes - All diagnoses',
    'Yes - Standardized tests only'
  )),
  
  -- Medication
  prescribes_stimulants TEXT,
  CHECK (prescribes_stimulants IN (
    "Don't Know",
    'No',
    'Yes - In-person only',
    'Yes - Online'
  )),
  adhd_specialist TEXT,
  CHECK (adhd_specialist IN ("Don't Know", 'Yes', 'No')),
  
  -- Ratings & stats
  average_rating NUMERIC(2,1) DEFAULT 0.0,
  CHECK (average_rating >= 0 AND average_rating <= 5),
  review_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  
  -- Status & moderation
  status TEXT DEFAULT 'pending',
  CHECK (status IN ('pending', 'approved', 'rejected', 'suspended', 'archived')),
  verified BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  rejection_reason TEXT,
  admin_notes TEXT,
  
  -- SEO
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[],
  
  -- Flexible storage
  extra_info JSONB DEFAULT '{}'::jsonb,
  original_data JSONB,
  
  -- Multi-step form tracking
  form_step_completed INTEGER DEFAULT 0,
  form_data_partial JSONB,
  
  -- Soft delete
  deleted_at TIMESTAMPTZ
);

-- ========================================
-- TABLE 4: MHP SUBMISSIONS
-- ========================================
CREATE TABLE mhp_submissions (
  id BIGSERIAL PRIMARY KEY,
  
  -- All same fields as mental_health_professionals
  submitted_by_name TEXT,
  submitted_by_city TEXT,
  submitted_by_email TEXT,
  submitted_by_phone TEXT,
  submitted_by_whatsapp TEXT,
  submission_notes TEXT,
  
  name_prefix TEXT,
  first_name TEXT NOT NULL,
  middle_name TEXT,
  last_name TEXT NOT NULL,
  credentials TEXT,
  
  profession TEXT NOT NULL,
  profession_tags TEXT[],
  specialist_tags TEXT[],
  
  city TEXT NOT NULL,
  city_id INTEGER REFERENCES cities(id),
  state TEXT,
  country TEXT DEFAULT 'India',
  address_line_1 TEXT,
  address_line_2 TEXT,
  address_line_3 TEXT,
  
  contact_phone TEXT,
  contact_email TEXT,
  contact_whatsapp TEXT,
  website TEXT,
  
  consultation_modes TEXT[] NOT NULL,
  online_platforms TEXT[],
  online_notes TEXT,
  offline_booking_method TEXT[],
  
  consultation_fee_min INTEGER,
  consultation_fee_max INTEGER,
  consultation_fee_currency TEXT DEFAULT 'INR',
  consultation_fee_notes TEXT,
  
  adhd_diagnosis_type TEXT,
  diagnosis_fee_min INTEGER,
  diagnosis_fee_max INTEGER,
  diagnosis_notes TEXT,
  accepts_previous_diagnosis TEXT,
  prescribes_stimulants TEXT,
  adhd_specialist TEXT,
  
  extra_info JSONB DEFAULT '{}'::jsonb,
  form_data_partial JSONB,
  
  -- Approval workflow
  status TEXT DEFAULT 'pending',
  CHECK (status IN ('pending', 'approved', 'rejected', 'needs_clarification')),
  reviewed_by TEXT,
  review_user UUID REFERENCES auth.users(id),
  reviewed_at TIMESTAMPTZ,
  rejection_reason TEXT,
  admin_notes TEXT,
  
  -- Link to approved MHP
  mhp_id BIGINT REFERENCES mental_health_professionals(id) ON DELETE SET NULL,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  submitted_at TIMESTAMPTZ
);

-- ========================================
-- TABLE 5: REVIEWS
-- ========================================
CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  mhp_id BIGINT NOT NULL REFERENCES mental_health_professionals(id) ON DELETE CASCADE,
  
  reviewer_name TEXT,
  reviewer_email TEXT,
  reviewer_user_id UUID REFERENCES auth.users(id),
  
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_title TEXT,
  review_text TEXT NOT NULL,
  
  treatment_type TEXT,
  visit_type TEXT,
  appointment_ease INTEGER CHECK (appointment_ease >= 1 AND appointment_ease <= 5),
  wait_time TEXT,
  would_recommend BOOLEAN,
  visited_date DATE,
  
  status TEXT DEFAULT 'pending',
  CHECK (status IN ('pending', 'approved', 'rejected', 'flagged')),
  approved_by TEXT,
  approved_at TIMESTAMPTZ,
  rejection_reason TEXT,
  
  helpful_count INTEGER DEFAULT 0,
  not_helpful_count INTEGER DEFAULT 0,
  reported_count INTEGER DEFAULT 0,
  report_reasons TEXT[],
  
  source TEXT DEFAULT 'website',
  submitted_by_ip INET,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ========================================
-- TABLE 6: MHP AUDIT LOG
-- ========================================
CREATE TABLE mhp_audit (
  id BIGSERIAL PRIMARY KEY,
  mhp_id BIGINT REFERENCES mental_health_professionals(id) ON DELETE CASCADE,
  changed_by TEXT,
  changed_by_user_id UUID REFERENCES auth.users(id),
  changed_at TIMESTAMPTZ DEFAULT NOW(),
  change_type TEXT,
  field_name TEXT,
  old_value TEXT,
  new_value TEXT,
  full_snapshot JSONB
);

-- ========================================
-- TABLE 3: USERS (Public users - submissions/reviews)
-- ========================================
CREATE TABLE users (
  -- Identity (from Supabase Auth)
  id UUID PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL DEFAULT generate_sequential_id('USR', 'users', 'user_id'),
  
  -- Auth (from Supabase Auth)
  email TEXT UNIQUE NOT NULL,
  
  -- Profile
  name TEXT,
  display_name TEXT UNIQUE,
  city TEXT,
  avatar_url TEXT,
  
  -- Contact (optional)
  phone TEXT,
  whatsapp TEXT,
  
  -- Social/platform info (legacy)
  screen_name TEXT,
  screen_name_platform TEXT,  -- 'discord', 'reddit', 'twitter'
  
  -- Preferences
  notification_preferences JSONB DEFAULT '{
    "email_reviews": false,
    "email_updates": false,
    "email_digest": "never"
  }'::jsonb,

  -- Activity tracking
  submission_count INTEGER DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  
  -- Status
  active BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  last_login_at TIMESTAMPTZ,
  email_verified_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ
);

-- ========================================
-- TABLE 4: ADMINS (Staff only)
-- ========================================
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  admin_id TEXT UNIQUE NOT NULL DEFAULT generate_sequential_id('ADM', 'admins', 'admin_id'),
  
  -- Links to users table (every admin is also a user)
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  
  -- Admin role
  role TEXT DEFAULT 'moderator',
  CHECK (role IN ('moderator', 'admin', 'super_admin')),
  
  -- Permissions
  can_approve_mhps BOOLEAN DEFAULT true,
  can_edit_cities BOOLEAN DEFAULT false,
  can_edit_tags BOOLEAN DEFAULT false,
  can_manage_admins BOOLEAN DEFAULT false,
  can_view_analytics BOOLEAN DEFAULT true,
  can_manage_content BOOLEAN DEFAULT false,
  
  -- Assignment tracking
  assigned_by UUID REFERENCES users(id),
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Admin-specific info
  department TEXT,  -- 'Content', 'Moderation', 'Support'
  internal_notes TEXT,
  
  -- Activity stats
  approvals_count INTEGER DEFAULT 0,
  rejections_count INTEGER DEFAULT 0,
  edits_count INTEGER DEFAULT 0,
  
  -- Status
  active BOOLEAN DEFAULT true,
  revoked_at TIMESTAMPTZ,
  revoked_by UUID REFERENCES users(id),
  revoked_reason TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);



-- ========================================
-- TABLE 10: UPDATES & FEATURES
-- ========================================
CREATE TABLE updates_features (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  content TEXT,
  feature_type TEXT,
  CHECK (feature_type IN ('update', 'feature', 'announcement', 'maintenance')),
  priority TEXT DEFAULT 'normal',
  CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  icon TEXT,
  link_url TEXT,
  link_text TEXT,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- TABLE 11: CONTACT MESSAGES
-- ========================================
CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  CHECK (status IN ('new', 'read', 'replied', 'archived')),
  replied_at TIMESTAMPTZ,
  replied_by TEXT,
  user_id UUID REFERENCES auth.users(id),
  submitted_ip INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ========================================
-- INDEXES - CITIES
-- ========================================
CREATE INDEX idx_cities_name ON cities(name);
CREATE INDEX idx_cities_slug ON cities(slug);
CREATE INDEX idx_cities_state ON cities(state);
CREATE INDEX idx_cities_active ON cities(active) WHERE active = true;
CREATE INDEX idx_cities_featured ON cities(featured) WHERE featured = true;
CREATE INDEX idx_cities_aliases ON cities USING GIN(aliases);

-- ========================================
-- INDEXES - MHPs
-- ========================================
CREATE INDEX idx_mhp_profession ON mental_health_professionals(profession);
CREATE INDEX idx_mhp_city ON mental_health_professionals(city);
CREATE INDEX idx_mhp_city_id ON mental_health_professionals(city_id);
CREATE INDEX idx_mhp_status ON mental_health_professionals(status) WHERE status = 'approved';
CREATE INDEX idx_mhp_slug ON mental_health_professionals(slug);
CREATE INDEX idx_mhp_rating ON mental_health_professionals(average_rating DESC);
CREATE INDEX idx_mhp_featured ON mental_health_professionals(featured) WHERE featured = true;
CREATE INDEX idx_mhp_profession_tags ON mental_health_professionals USING GIN(profession_tags);
CREATE INDEX idx_mhp_specialist_tags ON mental_health_professionals USING GIN(specialist_tags);
CREATE INDEX idx_mhp_consultation_modes ON mental_health_professionals USING GIN(consultation_modes);
CREATE INDEX idx_mhp_extra_info ON mental_health_professionals USING GIN(extra_info);

CREATE INDEX idx_mhp_name_search ON mental_health_professionals USING GIN(
  to_tsvector('english', 
    COALESCE(first_name, '') || ' ' || 
    COALESCE(middle_name, '') || ' ' || 
    COALESCE(last_name, '')
  )
);

-- ========================================
-- INDEXES - REVIEWS
-- ========================================
CREATE INDEX idx_reviews_mhp ON reviews(mhp_id);
CREATE INDEX idx_reviews_status ON reviews(status) WHERE status = 'approved';
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_created ON reviews(created_at DESC);

-- ========================================
-- INDEXES - SUBMISSIONS
-- ========================================
CREATE INDEX idx_submissions_status ON mhp_submissions(status);
CREATE INDEX idx_submissions_created ON mhp_submissions(created_at DESC);

-- ========================================
-- INDEXES - COMMUNITIES
-- ========================================
CREATE INDEX idx_communities_platform ON communities(platform);
CREATE INDEX idx_communities_featured ON communities(featured) WHERE featured = true;
CREATE INDEX idx_communities_slug ON communities(slug);

-- ========================================
-- INDEXES - BLOG
-- ========================================
CREATE INDEX idx_blog_slug ON blog_posts(slug);
CREATE INDEX idx_blog_status ON blog_posts(status) WHERE status = 'published';
CREATE INDEX idx_blog_published ON blog_posts(published_at DESC);

-- ========================================
-- INDEXES - UPDATES
-- ========================================
CREATE INDEX idx_updates_published ON updates_features(published) WHERE published = true;
CREATE INDEX idx_updates_type ON updates_features(feature_type);

-- ========================================
-- TRIGGERS - AUTO UPDATE TIMESTAMPS
-- ========================================
CREATE TRIGGER set_cities_updated_at
BEFORE UPDATE ON cities
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_mhp_updated_at
BEFORE UPDATE ON mental_health_professionals
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_submissions_updated_at
BEFORE UPDATE ON mhp_submissions
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_reviews_updated_at
BEFORE UPDATE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_communities_updated_at
BEFORE UPDATE ON communities
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_blog_updated_at
BEFORE UPDATE ON blog_posts
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER set_updates_updated_at
BEFORE UPDATE ON updates_features
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- TRIGGER - UPDATE MHP RATINGS
-- ========================================
CREATE OR REPLACE FUNCTION update_mhp_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE mental_health_professionals
  SET 
    average_rating = (
      SELECT ROUND(AVG(rating)::numeric, 1)
      FROM reviews
      WHERE mhp_id = NEW.mhp_id
      AND status = 'approved'
      AND deleted_at IS NULL
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE mhp_id = NEW.mhp_id
      AND status = 'approved'
      AND deleted_at IS NULL
    )
  WHERE id = NEW.mhp_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_mhp_rating
AFTER INSERT OR UPDATE OF status ON reviews
FOR EACH ROW
WHEN (NEW.status = 'approved')
EXECUTE FUNCTION update_mhp_rating();

-- ========================================
-- TRIGGER - UPDATE CITY STATS
-- ========================================
CREATE OR REPLACE FUNCTION update_city_stats()
RETURNS TRIGGER AS $$
DECLARE
  target_city_id INTEGER;
BEGIN
  IF TG_OP = 'DELETE' THEN
    target_city_id := OLD.city_id;
  ELSE
    target_city_id := NEW.city_id;
  END IF;
  
  IF target_city_id IS NOT NULL THEN
    UPDATE cities
    SET
      mhp_count = (
        SELECT COUNT(*)
        FROM mental_health_professionals
        WHERE city_id = target_city_id
        AND status = 'approved'
        AND deleted_at IS NULL
      ),
      psychiatrist_count = (
        SELECT COUNT(*)
        FROM mental_health_professionals
        WHERE city_id = target_city_id
        AND profession = 'Psychiatrist'
        AND status = 'approved'
        AND deleted_at IS NULL
      ),
      therapist_count = (
        SELECT COUNT(*)
        FROM mental_health_professionals
        WHERE city_id = target_city_id
        AND profession = 'Therapist'
        AND status = 'approved'
        AND deleted_at IS NULL
      ),
      coach_count = (
        SELECT COUNT(*)
        FROM mental_health_professionals
        WHERE city_id = target_city_id
        AND profession = 'Coach'
        AND status = 'approved'
        AND deleted_at IS NULL
      )
    WHERE id = target_city_id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_city_stats
AFTER INSERT OR UPDATE OF status, profession, city_id OR DELETE ON mental_health_professionals
FOR EACH ROW
EXECUTE FUNCTION update_city_stats();

-- ========================================
-- TRIGGER - AUTO-GENERATE SLUG
-- ========================================
CREATE OR REPLACE FUNCTION auto_generate_slug()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    IF TG_TABLE_NAME = 'mental_health_professionals' THEN
      NEW.slug := generate_slug(
        NEW.first_name || '-' || NEW.last_name || '-' || NEW.city
      );
    ELSIF TG_TABLE_NAME = 'cities' THEN
      NEW.slug := generate_slug(NEW.name);
    ELSIF TG_TABLE_NAME = 'blog_posts' THEN
      NEW.slug := generate_slug(NEW.title);
    ELSIF TG_TABLE_NAME = 'communities' THEN
      NEW.slug := generate_slug(NEW.name);
    ELSIF TG_TABLE_NAME = 'updates_features' THEN
      NEW.slug := generate_slug(NEW.title);
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_mhp_slug
BEFORE INSERT OR UPDATE ON mental_health_professionals
FOR EACH ROW
EXECUTE FUNCTION auto_generate_slug();

CREATE TRIGGER trigger_cities_slug
BEFORE INSERT OR UPDATE ON cities
FOR EACH ROW
EXECUTE FUNCTION auto_generate_slug();

CREATE TRIGGER trigger_blog_slug
BEFORE INSERT OR UPDATE ON blog_posts
FOR EACH ROW
EXECUTE FUNCTION auto_generate_slug();

CREATE TRIGGER trigger_communities_slug
BEFORE INSERT OR UPDATE ON communities
FOR EACH ROW
EXECUTE FUNCTION auto_generate_slug();

CREATE TRIGGER trigger_updates_slug
BEFORE INSERT OR UPDATE ON updates_features
FOR EACH ROW
EXECUTE FUNCTION auto_generate_slug();

-- ========================================
-- TRIGGER - AUDIT LOG
-- ========================================
CREATE OR REPLACE FUNCTION log_mhp_changes()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    INSERT INTO mhp_audit (
      mhp_id,
      changed_by,
      change_type,
      full_snapshot
    ) VALUES (
      NEW.id,
      CURRENT_USER,
      'update',
      row_to_json(NEW)::jsonb
    );
  ELSIF TG_OP = 'INSERT' THEN
    INSERT INTO mhp_audit (
      mhp_id,
      changed_by,
      change_type,
      full_snapshot
    ) VALUES (
      NEW.id,
      CURRENT_USER,
      'create',
      row_to_json(NEW)::jsonb
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_audit_mhp
AFTER INSERT OR UPDATE ON mental_health_professionals
FOR EACH ROW
EXECUTE FUNCTION log_mhp_changes();

-- ========================================
-- ROW LEVEL SECURITY (RLS)
-- ========================================

ALTER TABLE mental_health_professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE mhp_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public MHPs viewable"
ON mental_health_professionals FOR SELECT
USING (status = 'approved' AND deleted_at IS NULL);

CREATE POLICY "Public reviews viewable"
ON reviews FOR SELECT
USING (status = 'approved' AND deleted_at IS NULL);

CREATE POLICY "Authenticated users can submit"
ON mhp_submissions FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Admins have full access"
ON mental_health_professionals FOR ALL
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM users
    WHERE users.id = auth.uid()
    AND users.role = 'admin'
  )
);