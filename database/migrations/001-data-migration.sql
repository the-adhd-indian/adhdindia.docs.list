-- ============================================================================
-- DATA IMPORT SCRIPT FOR SUPABASE
-- ============================================================================
-- This script imports data from CSV files into the database.
-- Run these commands in Supabase SQL Editor.
--
-- IMPORTANT: Import in order: cities → professionals → reviews
-- ============================================================================

-- ============================================================================
-- STEP 1: Import Cities (34 cities pre-populated)
-- ============================================================================
-- Option A: Use Supabase Table Editor (RECOMMENDED)
-- 1. Go to Table Editor → cities
-- 2. Click "Insert" → "Import data from CSV"
-- 3. Upload cities_import.csv
-- 4. Map columns and import

-- Option B: Manual INSERT (if CSV import doesn't work)
-- Copy from cities_import.csv and paste here
-- Example:
/*
INSERT INTO cities (city_code, name, aliases, province, country) VALUES
('CTY001', 'Bhubaneswar', '{Bhubaneswar}', 'Odisha', 'India'),
('CTY002', 'Kochi', '{Cochin,Kochi}', 'Kerala', 'India'),
-- ... (add all 34 cities)
;
*/

-- Verify cities imported
SELECT COUNT(*) as city_count FROM cities;
-- Expected: 34

-- ============================================================================
-- STEP 2: Import Professionals
-- ============================================================================
-- Use Supabase Table Editor:
-- 1. Go to Table Editor → professionals
-- 2. Click "Insert" → "Import data from CSV"
-- 3. Upload professionals_import.csv
-- 4. Map columns and import

-- IMPORTANT: After import, we need to map city_code to city_id (UUID)
-- The CSV has city_code (CTY001), but table needs city_id (UUID)

-- Update professionals with city_id based on city_code
UPDATE professionals p
SET city_id = c.id,
    city = c.name,
    province = c.province
FROM cities c
WHERE p.city_name = c.name;

-- Verify all professionals have city_id
SELECT COUNT(*) as total_professionals FROM professionals;
SELECT COUNT(*) as with_city_id FROM professionals WHERE city_id IS NOT NULL;
SELECT COUNT(*) as missing_city_id FROM professionals WHERE city_id IS NULL;

-- Show professionals with missing city mapping
SELECT mhp_code, first_name, last_name, city_name 
FROM professionals 
WHERE city_id IS NULL;

-- ============================================================================
-- STEP 3: Import Reviews
-- ============================================================================
-- Use Supabase Table Editor:
-- 1. Go to Table Editor → reviews
-- 2. Click "Insert" → "Import data from CSV"
-- 3. Upload reviews_import.csv
-- 4. Map columns and import

-- IMPORTANT: After import, link reviews to professionals
-- The CSV has mhp_code (MHP0001), but table needs professional_id (UUID)

-- Update reviews with professional_id based on mhp_code
UPDATE reviews r
SET professional_id = p.id
FROM professionals p
WHERE r.mhp_code = p.mhp_code;

-- Update reviewer_city_id if city exists
UPDATE reviews r
SET reviewer_city_id = c.id
FROM cities c
WHERE LOWER(r.reviewer_city) = LOWER(c.name);

-- Verify all reviews linked to professionals
SELECT COUNT(*) as total_reviews FROM reviews;
SELECT COUNT(*) as linked_reviews FROM reviews WHERE professional_id IS NOT NULL;
SELECT COUNT(*) as orphaned_reviews FROM reviews WHERE professional_id IS NULL;

-- Show orphaned reviews (should be 0)
SELECT review_code, mhp_code, reviewer_name 
FROM reviews 
WHERE professional_id IS NULL;

-- ============================================================================
-- STEP 4: Calculate Ratings & Review Counts
-- ============================================================================
-- Update average_rating and review_count for all professionals

UPDATE professionals p
SET 
  average_rating = COALESCE((
    SELECT ROUND(AVG(rating)::numeric, 2)
    FROM reviews r
    WHERE r.professional_id = p.id 
      AND r.status = 'approved'
  ), 0.0),
  review_count = COALESCE((
    SELECT COUNT(*)
    FROM reviews r
    WHERE r.professional_id = p.id 
      AND r.status = 'approved'
  ), 0);

-- Verify ratings calculated
SELECT 
  COUNT(*) as total_professionals,
  COUNT(*) FILTER (WHERE review_count > 0) as with_reviews,
  COUNT(*) FILTER (WHERE review_count = 0) as without_reviews,
  ROUND(AVG(average_rating)::numeric, 2) as avg_rating_overall
FROM professionals;

-- Show top rated professionals
SELECT 
  mhp_code,
  full_name,
  city,
  average_rating,
  review_count
FROM professionals
WHERE review_count > 0
ORDER BY average_rating DESC, review_count DESC
LIMIT 10;

-- ============================================================================
-- STEP 5: Verify Data Integrity
-- ============================================================================

-- Check all foreign key relationships
SELECT 
  'cities' as table_name, 
  COUNT(*) as count 
FROM cities
UNION ALL
SELECT 'professionals', COUNT(*) FROM professionals
UNION ALL
SELECT 'reviews', COUNT(*) FROM reviews;

-- Verify foreign keys are working
SELECT 
  p.full_name as professional,
  c.name as city,
  COUNT(r.id) as review_count
FROM professionals p
LEFT JOIN cities c ON p.city_id = c.id
LEFT JOIN reviews r ON r.professional_id = p.id AND r.status = 'approved'
GROUP BY p.id, p.full_name, c.name
ORDER BY review_count DESC
LIMIT 10;

-- Check for data quality issues
SELECT 
  'Professionals without city' as issue,
  COUNT(*) as count
FROM professionals
WHERE city_id IS NULL
UNION ALL
SELECT 'Reviews without professional', COUNT(*)
FROM reviews
WHERE professional_id IS NULL
UNION ALL
SELECT 'Professionals without full_name', COUNT(*)
FROM professionals
WHERE full_name IS NULL OR full_name = ''
UNION ALL
SELECT 'Reviews with invalid rating', COUNT(*)
FROM reviews
WHERE rating < 1 OR rating > 5;

-- ============================================================================
-- STEP 6: Test Queries (Simulate API Calls)
-- ============================================================================

-- Test 1: Fetch all cities (for dropdown)
SELECT name 
FROM cities 
WHERE is_active = true 
ORDER BY name;

-- Test 2: Fetch all professions (for dropdown)
SELECT DISTINCT profession 
FROM professionals 
WHERE approved_status = 'approved'
ORDER BY profession;

-- Test 3: Fetch professionals by city
SELECT 
  p.mhp_code,
  p.full_name,
  p.profession,
  p.mode,
  p.average_rating,
  p.review_count,
  c.name as city
FROM professionals p
JOIN cities c ON p.city_id = c.id
WHERE c.name = 'Mumbai' 
  AND p.approved_status = 'approved'
ORDER BY p.average_rating DESC;

-- Test 4: Fetch single professional with reviews
SELECT 
  p.*,
  c.name as city_name,
  json_agg(
    json_build_object(
      'review_code', r.review_code,
      'reviewer_name', r.reviewer_name,
      'rating', r.rating,
      'review_text', r.review_text,
      'created_at', r.created_at
    ) ORDER BY r.created_at DESC
  ) FILTER (WHERE r.id IS NOT NULL) as reviews
FROM professionals p
LEFT JOIN cities c ON p.city_id = c.id
LEFT JOIN reviews r ON r.professional_id = p.id AND r.status = 'approved'
WHERE p.mhp_code = 'MHP0001'  -- Replace with actual code
GROUP BY p.id, c.name;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- If all queries above return expected results:
-- ✓ Cities imported (34)
-- ✓ Professionals imported and linked to cities
-- ✓ Reviews imported and linked to professionals
-- ✓ Ratings calculated
-- ✓ Foreign keys working
-- ✓ Data ready for API queries

-- Next steps:
-- 1. Set up Supabase client in frontend
-- 2. Create API functions (fetchDropdownData, fetchFilteredData, etc.)
-- 3. Test API endpoints
-- 4. Update website to use Supabase instead of Google Sheets
