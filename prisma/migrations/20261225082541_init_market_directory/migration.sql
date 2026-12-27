-- CreateEnum
CREATE TYPE "ProviderStatus" AS ENUM ('ACTIVE', 'DISABLED');

-- CreateEnum
CREATE TYPE "MarketCategory" AS ENUM ('FOREX', 'GOLD', 'CRYPTO', 'INDICES', 'COMMODITIES');

-- CreateTable
CREATE TABLE "data_providers" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "status" "ProviderStatus" NOT NULL DEFAULT 'DISABLED',
    "capabilities" JSONB NOT NULL DEFAULT '{}',
    "licensing_notes" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "data_providers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "market_symbols" (
    "id" UUID NOT NULL,
    "symbol" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "MarketCategory" NOT NULL,
    "provider_id" UUID NOT NULL,
    "provider_symbol" TEXT NOT NULL,
    "precision" INTEGER NOT NULL,
    "min_tick" DECIMAL(20,10) NOT NULL,
    "session_config" JSONB NOT NULL DEFAULT '{}',
    "is_active" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "market_symbols_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "data_providers_name_key" ON "data_providers"("name");

-- CreateIndex
CREATE UNIQUE INDEX "market_symbols_symbol_key" ON "market_symbols"("symbol");

-- CreateIndex
CREATE INDEX "market_symbols_category_is_active_idx" ON "market_symbols"("category", "is_active");

-- CreateIndex
CREATE UNIQUE INDEX "market_symbols_provider_id_provider_symbol_key" ON "market_symbols"("provider_id", "provider_symbol");

-- AddForeignKey
ALTER TABLE "market_symbols" ADD CONSTRAINT "market_symbols_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "data_providers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
