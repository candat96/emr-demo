# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

EMR SaaS multi-tenant — hệ thống bệnh án điện tử cho bệnh viện và phòng khám tại Việt Nam. MVP target: 2026-07-31 (~130/400 features across 8 of 16 modules).

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript strict + shadcn/ui + Tailwind CSS + Zustand + TanStack Query + React Hook Form + Zod
- **Backend**: NestJS + TypeScript strict + PostgreSQL + TypeORM/Prisma + Redis + Kafka + Elasticsearch
- **Auth**: Keycloak (OIDC) + JWT + RBAC (8 roles: Doctor, Nurse, Pharmacist, Lab Tech, Radiologist, Admin, Manager, Director)
- **Infra**: Docker + Kubernetes + Helm + Terraform + GitLab CI/CD + Nginx Ingress + PgBouncer
- **i18n**: next-intl (Vietnamese + English)

## Architecture

### Multi-Tenancy (Database-per-Tenant)
Each clinic gets an isolated PostgreSQL database (`emr_{clinic_slug}`). Tenant resolution: subdomain (`clinic-abc.emr.vn`) → header (`X-Tenant-ID`) → JWT claim (`tenant_id`). Separate Keycloak realm per tenant.

### Microservices
API Gateway → Patient Service, Clinical Service, Pharmacy Service, Laboratory Service, Imaging Service, Billing Service, Scheduling Service, Notification Service, Auth Service, Integration Service, Tenant Service. Kafka event bus for async communication. gRPC for inter-service calls.

## Healthcare Standards

- **HL7 FHIR R4**: RESTful API standard (primary)
- **HL7 v2.5.1**: Legacy system messaging (LIS, RIS)
- **ICD-10/11**: Diagnosis coding
- **LOINC**: Lab test codes
- **SNOMED CT**: Clinical terminology
- **DICOM**: Medical imaging
- **ATC**: Drug classification
- **QCVN 01:2025/BYT**: Vietnam EMR message structure
- **XML 4210**: BHXH (Social Insurance) claims format

## Vietnam Regulatory Compliance

- **NĐ 13/2023/NĐ-CP**: Personal Data Protection (72-hour breach notification)
- **NĐ 53/2022/NĐ-CP**: Data localization (patient data must reside in Vietnam)
- **TT 46/2018/TT-BYT**: EMR standards (10-year retention, digital signature)
- **TT 13/2025/TT-BYT**: EMR implementation guidelines
- **QĐ 130/QĐ-BYT**: BHXH XML 4210 claim format

## Critical Development Rules

### Patient Safety First
- Drug interaction checks MUST run before prescription save
- Clinical alerts CANNOT be silently dismissed — require explicit acknowledgement
- Confirmations required for dangerous clinical actions
- Soft delete only for clinical data — never hard delete
- Immutable, hash-chained audit trail on all clinical tables (10-year retention)

### Security
- No `any` in TypeScript — strict mode enforced
- DTOs validated with class-validator (backend) or Zod (frontend)
- Auth guard on every controller, tenant guard on tenant-scoped endpoints
- PHI fields encrypted at rest (AES-256), TLS 1.3+ in transit
- PHI database columns suffixed with `_encrypted`
- MFA required for PHI access

### Data Conventions
- Database tables: `snake_case`
- Database names: `emr_{clinic_slug}`
- APIs: RESTful with `/v1/` versioning
- Error codes: domain-specific (e.g., `ERR_DRUG_ALLERGY_CONFLICT`)
- No N+1 queries — optimize with JOINs
- Database transactions for multi-table writes

### Quality Gates
- Test coverage >80% for new code
- PR required (no direct push to main)
- Minimum 1 reviewer (TechLead for architecture changes)
- Security scan must pass (no high vulnerabilities)

## Document Locations

- **BA Documents (chi tiết)**: `/ba-documents/` — Tài liệu Business Analysis đầy đủ cho 16 modules (use cases, business rules, data models, API endpoints, FHIR mappings, wireframes, MVP classification)
- **Project Documents**: `/documents/` — Project plan và tài liệu QCVN

### BA Documents (`/ba-documents/`)
- `01-patient-administration.md` — Quản lý bệnh nhân (30 features)
- `02-appointment-scheduling.md` — Lịch hẹn & Xếp lịch (30 features)
- `03-emr-core.md` — Bệnh án điện tử EMR Core (60 features)
- `04-prescription-pharmacy.md` — Đơn thuốc & Dược (40 features)
- `05-laboratory.md` — Xét nghiệm (30 features)
- `06-imaging.md` — Chẩn đoán hình ảnh (20 features)
- `07-billing.md` — Thanh toán & Hoá đơn (25 features)
- `08-inventory.md` — Tồn kho (20 features)
- `09-reporting-analytics.md` — Báo cáo & Phân tích (20 features)
- `10-administration.md` — Quản trị hệ thống (15 features)
- `11-telemedicine.md` — Khám từ xa (20 features)
- `12-patient-portal-mobile.md` — Cổng bệnh nhân & Mobile (25 features)
- `13-integration-interoperability.md` — Tích hợp & Liên thông (25 features)
- `14-nursing-ward-management.md` — Điều dưỡng & Quản lý buồng (25 features)
- `15-operating-room-surgery.md` — Phòng mổ & Phẫu thuật (20 features)
- `16-compliance-security.md` — Tuân thủ & Bảo mật (20 features)

## Agent Roles

Specialized agent configurations are in `.claude/agents/`. Use the appropriate subagent type for domain-specific tasks (backend, frontend, devops, tech-lead, qa, ui-ux, business-analyst, code-reviewer, integration-gateway, mobile, project-manager).

## Sprint Plan

- **Phase 0** (Sprint 1-2, Mar 17 - Apr 12): Foundation — Docker, DB schema, NestJS scaffold, Next.js setup, design system, auth
- **Phase 1** (Sprint 3-5, Apr 13 - May 24): Patient admin, appointments, admin panel
- **Phase 2** (Sprint 6-8, May 25 - Jul 5): EMR encounters, SOAP notes, prescriptions, billing
- **Phase 3** (Sprint 9-10, Jul 6 - Jul 31): BHXH integration, UAT, security audit, go-live
