-- Run this in Supabase SQL Editor to diagnose city issues

-- 1. Check total cities in table
SELECT COUNT(*) as total_cities FROM cities;

-- 2. Check active cities
SELECT COUNT(*) as active_cities FROM cities WHERE is_active = true;

-- 3. List all cities with their status
SELECT 
    id, 
    name, 
    alias,
    is_active,
    created_at
FROM cities 
ORDER BY name;

-- 4. Check for duplicate city names
SELECT 
    name, 
    COUNT(*) as count,
    STRING_AGG(id, ', ') as city_ids
FROM cities 
GROUP BY name 
HAVING COUNT(*) > 1;

-- 5. Find cities used in professionals that don't exist in cities table
-- (This will find Cansaulim and Dombivli)
SELECT DISTINCT
    p.city_id,
    c.name as city_name_from_table
FROM professionals p
LEFT JOIN cities c ON p.city_id = c.id
WHERE p.approved_status = 'approved'
ORDER BY c.name NULLS FIRST;

-- 6. Check if there are NULL or invalid city_id references
SELECT 
    COUNT(*) as pros_with_null_city,
    STRING_AGG(DISTINCT mhp_id, ', ') as affected_mhp_ids
FROM professionals 
WHERE city_id IS NULL 
    AND approved_status = 'approved';

-- 7. Check for city name variants in professionals table
-- (In case professionals.city stores the name instead of ID - data model issue)
SELECT 
    column_name,
    data_type
FROM information_schema.columns
WHERE table_name = 'professionals'
    AND column_name LIKE '%city%';
