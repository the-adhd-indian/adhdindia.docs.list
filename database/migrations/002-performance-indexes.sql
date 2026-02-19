-- ============================================================================
-- PHASE 1 FINAL CLEANUP - Run After Data Import
-- ============================================================================

-- ============================================================================
-- STEP 1: Fix full_name to be GENERATED column
-- ============================================================================
ALTER TABLE professionals ALTER COLUMN full_name DROP NOT NULL;
ALTER TABLE professionals DROP COLUMN full_name;
ALTER TABLE professionals ADD COLUMN full_name TEXT 
  GENERATED ALWAYS AS (
    TRIM(CONCAT_WS(' ',
      NULLIF(prefix, ''),
      first_name,
      NULLIF(middle_name, ''),
      last_name
    ))
  ) STORED NOT NULL;

COMMENT ON COLUMN professionals.full_name IS 'Auto-generated from name components';


-- ============================================================================
-- STEP 2: Fix approved_status default (should be pending for new submissions)
-- ============================================================================
ALTER TABLE professionals ALTER COLUMN approved_status SET DEFAULT 'pending';
ALTER TABLE reviews ALTER COLUMN approved_status SET DEFAULT 'pending';


-- ============================================================================
-- STEP 3: Add missing CHECK constraints
-- ============================================================================
ALTER TABLE professionals ADD CONSTRAINT professionals_approved_status_check 
CHECK (approved_status = ANY(ARRAY[
  'pending'::text,
  'approved'::text,
  'rejected'::text,
  'archived'::text,
  'hidden'::text,
  'retired'::text
]));

-- Reviews constraint already exists, but verify:
-- SELECT conname, pg_get_constraintdef(oid) 
-- FROM pg_constraint 
-- WHERE conrelid = 'reviews'::regclass AND conname LIKE '%status%';


-- ============================================================================
-- STEP 4: Create CRITICAL performance indexes
-- ============================================================================

-- Cities table
CREATE INDEX IF NOT EXISTS idx_cities_is_active ON cities(is_active);
CREATE INDEX IF NOT EXISTS idx_cities_name ON cities(name);

-- Professionals table - Search & Filter Performance
CREATE INDEX IF NOT EXISTS idx_professionals_city_id ON professionals(city_id);
CREATE INDEX IF NOT EXISTS idx_professionals_approved_status ON professionals(approved_status);
CREATE INDEX IF NOT EXISTS idx_professionals_profession ON professionals(profession);
CREATE INDEX IF NOT EXISTS idx_professionals_mode ON professionals USING GIN(mode);

-- Compound indexes for common queries
CREATE INDEX IF NOT EXISTS idx_professionals_city_approved 
  ON professionals(city_id, approved_status) 
  WHERE approved_status = 'approved';

CREATE INDEX IF NOT EXISTS idx_professionals_slug ON professionals(slug);

-- Reviews table - Join & Filter Performance
CREATE INDEX IF NOT EXISTS idx_reviews_professional_id ON reviews(professional_id);
CREATE INDEX IF NOT EXISTS idx_reviews_approved_status ON reviews(approved_status);

-- Compound index for approved reviews by professional
CREATE INDEX IF NOT EXISTS idx_reviews_professional_approved 
  ON reviews(professional_id, approved_status) 
  WHERE approved_status = 'approved';

-- Sort by recency
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);


-- ============================================================================
-- STEP 5: Enable Row Level Security
-- ============================================================================
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;


-- ============================================================================
-- STEP 6: Create RLS Policies (Phase 1 - Public Read Only)
-- ============================================================================

-- Drop existing policies if any
DROP POLICY IF EXISTS "Public cities access" ON cities;
DROP POLICY IF EXISTS "Public professionals access" ON professionals;
DROP POLICY IF EXISTS "Public reviews access" ON reviews;

-- Cities: Public read for active cities
CREATE POLICY "Public cities access"
  ON cities FOR SELECT
  USING (is_active = true);

-- Professionals: Public read for approved only
CREATE POLICY "Public professionals access"
  ON professionals FOR SELECT
  USING (approved_status = 'approved');

-- Reviews: Public read for approved only
CREATE POLICY "Public reviews access"
  ON reviews FOR SELECT
  USING (approved_status = 'approved');


-- ============================================================================
-- STEP 7: Verify Data Integrity
-- ============================================================================

-- Check for NULL city_id (should be 0 if import was complete)
SELECT COUNT(*) as missing_city_id 
FROM professionals 
WHERE city_id IS NULL;

-- Check for orphaned reviews (should be 0)
SELECT COUNT(*) as orphaned_reviews
FROM reviews r
WHERE NOT EXISTS (
  SELECT 1 FROM professionals p WHERE p.id = r.professional_id
);

-- Verify review counts match
SELECT 
  p.id,
  p.full_name,
  p.review_count as stored_count,
  COUNT(r.id) as actual_count,
  p.review_count - COUNT(r.id) as difference
FROM professionals p
LEFT JOIN reviews r ON r.professional_id = p.id AND r.approved_status = 'approved'
GROUP BY p.id
HAVING p.review_count != COUNT(r.id)
ORDER BY difference DESC
LIMIT 10;


-- ============================================================================
-- STEP 8: Update review counts (if differences found above)
-- ============================================================================

-- Recalculate all review counts
UPDATE professionals p
SET 
  review_count = (
    SELECT COUNT(*) 
    FROM reviews r 
    WHERE r.professional_id = p.id 
    AND r.approved_status = 'approved'
  ),
  average_rating = (
    SELECT ROUND(AVG(r.rating)::numeric, 2)
    FROM reviews r 
    WHERE r.professional_id = p.id 
    AND r.approved_status = 'approved'
  );


-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Summary stats
SELECT 
  'Cities' as table_name,
  COUNT(*) as total,
  COUNT(*) FILTER (WHERE is_active = true) as active
FROM cities

UNION ALL

SELECT 
  'Professionals',
  COUNT(*),
  COUNT(*) FILTER (WHERE approved_status = 'approved')
FROM professionals

UNION ALL

SELECT 
  'Reviews',
  COUNT(*),
  COUNT(*) FILTER (WHERE approved_status = 'approved')
FROM reviews;


-- Check indexes created
SELECT 
  schemaname,
  tablename,
  indexname,
  indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename IN ('cities', 'professionals', 'reviews')
ORDER BY tablename, indexname;


-- Check RLS policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename;
