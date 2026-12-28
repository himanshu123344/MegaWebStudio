-- HR defaults for new letters. A new table only: no existing table or row is changed.
CREATE TABLE "HrDefaults" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
    "signatoryName" TEXT NOT NULL DEFAULT '',
    "signatoryTitle" TEXT NOT NULL DEFAULT '',
    "workLocation" TEXT NOT NULL DEFAULT '',
    "employmentType" TEXT NOT NULL DEFAULT 'Full-time',
    "probation" TEXT NOT NULL DEFAULT '',
    "offerValidDays" INTEGER NOT NULL DEFAULT 7,
    "extraTerms" TEXT NOT NULL DEFAULT '',
    "updatedBy" TEXT NOT NULL DEFAULT '',
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
