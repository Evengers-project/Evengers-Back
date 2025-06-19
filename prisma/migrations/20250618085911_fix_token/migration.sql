/*
  Warnings:

  - The primary key for the `Token` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `Token` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[token]` on the table `Token` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Token` DROP PRIMARY KEY,
    DROP COLUMN `id`,
    ADD PRIMARY KEY (`type`, `userId`);

-- CreateIndex
CREATE UNIQUE INDEX `Token_token_key` ON `Token`(`token`);
