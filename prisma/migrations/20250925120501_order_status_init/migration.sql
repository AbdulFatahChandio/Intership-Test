/*
  Warnings:

  - Added the required column `orderStatus` to the `OrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."OrderStatus" AS ENUM ('processing', 'shipped');

-- AlterTable
ALTER TABLE "public"."OrderItem" ADD COLUMN     "orderStatus" "public"."OrderStatus" NOT NULL;
