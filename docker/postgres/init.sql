-- ============================================================
-- EMR SaaS — PostgreSQL Init Script
-- Database-per-Tenant architecture
-- ============================================================

-- Master database (tenant registry, shared config)
-- Already created by POSTGRES_DB env var

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Tenant registry table
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    database_name VARCHAR(100) UNIQUE NOT NULL,
    subdomain VARCHAR(100) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended', 'pending')),
    plan VARCHAR(50) DEFAULT 'basic' CHECK (plan IN ('basic', 'standard', 'premium', 'enterprise')),
    config JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed demo tenant
INSERT INTO tenants (slug, name, database_name, subdomain, status, plan, config)
VALUES (
    'demo-hospital',
    'Bệnh viện Demo',
    'emr_demo_hospital',
    'demo',
    'active',
    'premium',
    '{
        "modules": ["patient", "appointment", "emr", "pharmacy", "laboratory", "imaging", "billing", "inventory", "reporting", "admin", "telemedicine", "nursing", "surgery", "compliance", "integration"],
        "branding": {
            "primaryColor": "#1677ff",
            "logo": null
        },
        "settings": {
            "timezone": "Asia/Ho_Chi_Minh",
            "locale": "vi",
            "currency": "VND",
            "dateFormat": "DD/MM/YYYY"
        }
    }'
) ON CONFLICT (slug) DO NOTHING;

-- Create demo tenant database
SELECT 'CREATE DATABASE emr_demo_hospital OWNER emr_user'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'emr_demo_hospital')\gexec

-- Log
DO $$
BEGIN
    RAISE NOTICE 'EMR SaaS database initialized successfully';
END $$;
