-- HR letters (offer letters, later joining letters). A new table only: no existing table or row is changed.
CREATE TABLE "HrLetter" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "token" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'OFFER',
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "offerId" TEXT,
    "candidateName" TEXT NOT NULL,
    "candidateEmail" TEXT NOT NULL,
    "candidatePhone" TEXT NOT NULL DEFAULT '',
    "candidateAddress" TEXT NOT NULL DEFAULT '',
    "designation" TEXT NOT NULL,
    "department" TEXT NOT NULL DEFAULT '',
    "employmentType" TEXT NOT NULL DEFAULT 'Full-time',
    "workLocation" TEXT NOT NULL DEFAULT '',
    "reportingTo" TEXT NOT NULL DEFAULT '',
    "workHours" TEXT NOT NULL DEFAULT '',
    "probation" TEXT NOT NULL DEFAULT '',
    "noticePeriod" TEXT NOT NULL DEFAULT '',
    "joiningDate" DATETIME,
    "validUntil" DATETIME,
    "ctcAnnual" INTEGER NOT NULL DEFAULT 0,
    "salaryBreakup" TEXT NOT NULL DEFAULT '[]',
    "intro" TEXT NOT NULL DEFAULT '',
    "terms" TEXT NOT NULL DEFAULT '',
    "signatoryName" TEXT NOT NULL DEFAULT '[naam]',
    "signatoryTitle" TEXT NOT NULL DEFAULT '[designation]',
    "sentAt" DATETIME,
    "respondedAt" DATETIME,
    "responseNote" TEXT NOT NULL DEFAULT '',
    "createdBy" TEXT NOT NULL DEFAULT '',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX "HrLetter_token_key" ON "HrLetter"("token");
CREATE UNIQUE INDEX "HrLetter_number_key" ON "HrLetter"("number");
CREATE INDEX "HrLetter_status_idx" ON "HrLetter"("status");
CREATE INDEX "HrLetter_type_idx" ON "HrLetter"("type");
CREATE INDEX "HrLetter_createdAt_idx" ON "HrLetter"("createdAt");
