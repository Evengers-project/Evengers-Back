/*
  Warnings:

  - You are about to drop the column `isActive` on the `Association` table. All the data in the column will be lost.
  - You are about to drop the column `date` on the `Notification` table. All the data in the column will be lost.
  - You are about to drop the column `ability` on the `Preset` table. All the data in the column will be lost.
  - You are about to drop the column `abilities` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `expirationDate` on the `Token` table. All the data in the column will be lost.
  - You are about to drop the column `refreshToken` on the `Token` table. All the data in the column will be lost.
  - The values [AUTHENTICATION] on the enum `Token_type` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `endDate` on the `UserHasEventAndAbility` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `UserHasEventAndAbility` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `Availability` DROP FOREIGN KEY `Availability_associationId_fkey`;

-- DropForeignKey
ALTER TABLE `Availability` DROP FOREIGN KEY `Availability_userId_fkey`;

-- DropForeignKey
ALTER TABLE `EventHasAbility` DROP FOREIGN KEY `EventHasAbility_abilityId_fkey`;

-- DropForeignKey
ALTER TABLE `PresetHasAbility` DROP FOREIGN KEY `PresetHasAbility_abilityId_fkey`;

-- DropForeignKey
ALTER TABLE `Token` DROP FOREIGN KEY `Token_userId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasAbility` DROP FOREIGN KEY `UserHasAbility_userId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasAssociation` DROP FOREIGN KEY `UserHasAssociation_associationId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasAssociation` DROP FOREIGN KEY `UserHasAssociation_userId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasEvent` DROP FOREIGN KEY `UserHasEvent_eventId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasEvent` DROP FOREIGN KEY `UserHasEvent_userId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasEventAndAbility` DROP FOREIGN KEY `UserHasEventAndAbility_availabilityId_fkey`;

-- DropForeignKey
ALTER TABLE `UserHasNotification` DROP FOREIGN KEY `UserHasNotification_userId_fkey`;

-- DropIndex
DROP INDEX `Availability_associationId_fkey` ON `Availability`;

-- DropIndex
DROP INDEX `Availability_userId_fkey` ON `Availability`;

-- DropIndex
DROP INDEX `Token_userId_fkey` ON `Token`;

-- DropIndex
DROP INDEX `UserHasAssociation_associationId_fkey` ON `UserHasAssociation`;

-- DropIndex
DROP INDEX `UserHasEvent_eventId_fkey` ON `UserHasEvent`;

-- DropIndex
DROP INDEX `UserHasEventAndAbility_availabilityId_fkey` ON `UserHasEventAndAbility`;

-- DropIndex
DROP INDEX `UserHasNotification_userId_fkey` ON `UserHasNotification`;

-- AlterTable
ALTER TABLE `Address` MODIFY `longitude` DECIMAL(10, 8) NULL,
    MODIFY `latitude` DECIMAL(11, 8) NULL;

-- AlterTable
ALTER TABLE `Association` DROP COLUMN `isActive`,
    ADD COLUMN `status` ENUM('ACTIVE', 'INACTIVE', 'BLOCKED') NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE `Notification` DROP COLUMN `date`;

-- AlterTable
ALTER TABLE `Preset` DROP COLUMN `ability`;

-- AlterTable
ALTER TABLE `Profile` DROP COLUMN `abilities`;

-- AlterTable
ALTER TABLE `Token` DROP COLUMN `expirationDate`,
    DROP COLUMN `refreshToken`,
    MODIFY `type` ENUM('ACCESS', 'REFRESH', 'RESET') NOT NULL;

-- AlterTable
ALTER TABLE `UserHasEventAndAbility` DROP COLUMN `endDate`,
    DROP COLUMN `startDate`;

-- AddForeignKey
ALTER TABLE `Availability` ADD CONSTRAINT `Availability_associationId_fkey` FOREIGN KEY (`associationId`) REFERENCES `Association`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Availability` ADD CONSTRAINT `Availability_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasNotification` ADD CONSTRAINT `UserHasNotification_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasEventAndAbility` ADD CONSTRAINT `UserHasEventAndAbility_availabilityId_fkey` FOREIGN KEY (`availabilityId`) REFERENCES `Availability`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `PresetHasAbility` ADD CONSTRAINT `PresetHasAbility_abilityId_fkey` FOREIGN KEY (`abilityId`) REFERENCES `Ability`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EventHasAbility` ADD CONSTRAINT `EventHasAbility_abilityId_fkey` FOREIGN KEY (`abilityId`) REFERENCES `Ability`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasAbility` ADD CONSTRAINT `UserHasAbility_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasAssociation` ADD CONSTRAINT `UserHasAssociation_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasAssociation` ADD CONSTRAINT `UserHasAssociation_associationId_fkey` FOREIGN KEY (`associationId`) REFERENCES `Association`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Token` ADD CONSTRAINT `Token_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasEvent` ADD CONSTRAINT `UserHasEvent_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserHasEvent` ADD CONSTRAINT `UserHasEvent_eventId_fkey` FOREIGN KEY (`eventId`) REFERENCES `Event`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
