SET @has_notes := (
  SELECT COUNT(*)
  FROM information_schema.columns
  WHERE table_schema = DATABASE()
    AND table_name = 'wod_versions'
    AND column_name = 'notes'
);
SET @sql := IF(@has_notes = 0,
  'ALTER TABLE wod_versions ADD COLUMN notes VARCHAR(1000) NULL AFTER rounds, ALGORITHM=INSTANT',
  'SELECT 1');
PREPARE statement FROM @sql;
EXECUTE statement;
DEALLOCATE PREPARE statement;
