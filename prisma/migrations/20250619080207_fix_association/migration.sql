/*
  Warnings:

  - You are about to drop the column `fondationDate` on the `Association` table. All the data in the column will be lost.
  - Added the required column `foundingDate` to the `Association` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Association` DROP COLUMN `fondationDate`,
    ADD COLUMN `foundingDate` DATETIME(3) NOT NULL;
