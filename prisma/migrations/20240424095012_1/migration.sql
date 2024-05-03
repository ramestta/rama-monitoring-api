-- CreateEnum
CREATE TYPE "NodeType" AS ENUM ('SENTRY_FULL', 'SENTRY_ARCHIVE', 'RPC', 'VALIDATOR');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'VALIDATOR', 'DELEGATOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ACTIVE', 'INACTIVE', 'LOCKED', 'UNSTAKED');

-- CreateEnum
CREATE TYPE "CurrentState" AS ENUM ('OFFBOARDED', 'HEALTHY', 'UNHEALTHY');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoUrl" TEXT,
    "url" TEXT,
    "description" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "validatorId" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "checkpoints" (
    "id" TEXT NOT NULL,
    "validator_id" TEXT,
    "checkpoint_number" TEXT NOT NULL,
    "proposer" TEXT,
    "commissioned_reward" TEXT,
    "signer_address" TEXT,
    "timestamp" TEXT NOT NULL,
    "total_reward" TEXT,
    "delegators_reward" TEXT,
    "transaction_hash" TEXT NOT NULL,
    "validator_reward" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3),

    CONSTRAINT "checkpoints_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "validators" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "description" TEXT,
    "logo_Url" TEXT,
    "validator_Id" TEXT NOT NULL,
    "owner" TEXT NOT NULL,
    "signer" TEXT NOT NULL,
    "commission_rate" TEXT NOT NULL,
    "signer_pub_key" TEXT NOT NULL,
    "self_stake" TEXT NOT NULL,
    "delegated_stake" TEXT NOT NULL,
    "is_In_auction" BOOLEAN NOT NULL,
    "auction_amount" TEXT NOT NULL,
    "claimed_reward" TEXT,
    "activation_epoch" TEXT NOT NULL,
    "total_staked" TEXT NOT NULL,
    "deactivation_epoch" TEXT NOT NULL,
    "jail_end_epoch" TEXT NOT NULL,
    "status" INTEGER NOT NULL,
    "contract_address" TEXT,
    "signer_matic_balance" TEXT,
    "uptime_percent" INTEGER,
    "delegation_enabled" BOOLEAN,
    "delegator_count" TEXT,
    "delegator_unclaimed_rewards" TEXT,
    "validator_unclaimed_rewards" TEXT,
    "delegator_claimed_rewards" TEXT,
    "checkpoints_missed" TEXT,
    "checkpoints_signed" TEXT,
    "missed_latest_checkpointcount" TEXT,
    "performance_Index" TEXT,
    "last_Considered_engagement_checkpoint" TEXT,
    "current_state" "CurrentState",
    "userId" TEXT,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "update_at" TIMESTAMP(3),

    CONSTRAINT "validators_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Delegator" (
    "id" TEXT NOT NULL,
    "amount" TEXT,
    "completed" BOOLEAN,
    "validator_id" TEXT NOT NULL,
    "bonded_validator" TEXT,
    "address" TEXT,
    "claimed_reward" TEXT NOT NULL,
    "shares" TEXT,
    "deactivation_epoch" TEXT,
    "unbond_started_tx_hash" TEXT,
    "unbond_started_timestamp" TEXT,
    "unbond_claimed_timestamp" TEXT,
    "userId" TEXT,

    CONSTRAINT "Delegator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Node" (
    "id" TEXT NOT NULL,
    "nodetype" "NodeType" NOT NULL,
    "server_ip" TEXT,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Node_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "validators_validator_Id_key" ON "validators"("validator_Id");

-- CreateIndex
CREATE UNIQUE INDEX "validators_userId_key" ON "validators"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Delegator_userId_key" ON "Delegator"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Node_userId_key" ON "Node"("userId");

-- AddForeignKey
ALTER TABLE "validators" ADD CONSTRAINT "validators_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Delegator" ADD CONSTRAINT "Delegator_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Node" ADD CONSTRAINT "Node_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
