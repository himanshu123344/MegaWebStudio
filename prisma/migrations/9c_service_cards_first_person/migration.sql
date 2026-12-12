-- Service cards: one person runs the studio, so "we" becomes "I".
UPDATE "Service" SET "heroDesc" = REPLACE(REPLACE("heroDesc", ' We ', ' I '), ' we ', ' I ')
WHERE "heroDesc" LIKE '% we %';
