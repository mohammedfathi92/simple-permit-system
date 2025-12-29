-- CreateEnum
CREATE TYPE "PermitStatus" AS ENUM ('Pending', 'Approved', 'Rejected');

-- CreateTable
CREATE TABLE "permit_applications" (
    "id" TEXT NOT NULL,
    "application_name" TEXT NOT NULL,
    "applicant_email" TEXT NOT NULL,
    "permit_type" TEXT NOT NULL,
    "application_status" "PermitStatus" NOT NULL DEFAULT 'Pending',
    "submitted_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "permit_applications_pkey" PRIMARY KEY ("id")
);
