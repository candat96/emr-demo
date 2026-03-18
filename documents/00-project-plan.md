# EMR Project Development Plan

> **Project**: EMR - Bệnh án điện tử
> **Goal**: Tạo ra phần mềm EMR chuẩn y tế
> **Target Date**: 2026-07-31 (MVP)
> **Total Features**: ~400 across 16 modules
> **MVP Features**: ~130 features (core clinical workflow)
> **Created**: 2026-03-16 | **Author**: PM Agent

---

## 1. Executive Summary

Dự án EMR SaaS multi-tenant nhằm xây dựng hệ thống bệnh án điện tử chuẩn quốc tế (HL7 FHIR R4, ICD-10) cho bệnh viện và phòng khám tại Việt Nam. Với timeline ~18 tuần và team 8 agents, chúng ta áp dụng chiến lược **MVP-first**: tập trung vào core clinical workflow trước, mở rộng module sau.

### MVP Scope (Target: 2026-07-31)
- Module 1: Quản lý bệnh nhân (20/30 features)
- Module 2: Lịch hẹn & Xếp lịch (15/30 features)
- Module 3: Bệnh án điện tử — EMR Core (25/60 features)
- Module 4: Đơn thuốc & Dược — Cơ bản (15/40 features)
- Module 10: Quản trị hệ thống (10/15 features)
- Module 16: Tuân thủ & Bảo mật — Foundation (10/20 features)
- Module 7: Thanh toán — Cơ bản (10/25 features)
- Module 13: Tích hợp — BHXH cơ bản (5/25 features)

### Post-MVP (Q3-Q4 2026)
- Module 5: Xét nghiệm
- Module 6: Chẩn đoán hình ảnh
- Module 8: Tồn kho
- Module 9: Báo cáo & Phân tích
- Module 11: Khám từ xa
- Module 12: Cổng bệnh nhân & Mobile
- Module 14: Điều dưỡng & Quản lý buồng
- Module 15: Phòng mổ & Phẫu thuật
- Remaining features from MVP modules

---

## 2. Team & Capacity

| Agent | Role | Sprint Capacity | Primary Modules |
|-------|------|----------------|-----------------|
| CTO | Architecture, technical decisions | Review + guidance | Cross-cutting |
| BE | Backend Developer | Full sprint | APIs, DB, business logic |
| FE Web | Frontend Developer | Full sprint | Web UI, components |
| FE Mobile | Mobile Developer | Full sprint (Phase 2+) | Mobile app (post-MVP) |
| Designer | UI/UX Designer | Full sprint | Wireframes, design system |
| DevOps | Infrastructure | Full sprint (Phase 0), then support | CI/CD, deploy, monitoring |
| Code Review | Quality gate | Continuous | All PRs |
| PM | Project coordination | Continuous | Planning, tracking |

**Estimated velocity**: ~15 story points/sprint/developer (BE + FE Web parallel)

---

## 3. Sprint Plan (2-week sprints)

### Phase 0: Foundation — Sprint 1-2 (Mar 17 - Apr 12)

**Sprint Goal**: Infrastructure sẵn sàng, dev environment stable, design system ready

#### Sprint 1 (Mar 17 - Mar 29)

| Task | Agent | Priority | Relates to |
|------|-------|----------|------------|
| Docker + docker-compose dev environment | DevOps | Critical | DEE-10 |
| PostgreSQL setup + multi-tenant schema design | BE | Critical | DEE-2 |
| NestJS project scaffold + folder structure | BE | Critical | DEE-2 |
| Next.js 14 App Router + Tailwind + shadcn/ui setup | FE Web | Critical | DEE-3 |
| Design system: typography, colors, spacing, tokens | Designer | Critical | — |
| CI/CD pipeline (lint, test, build) | DevOps | High | DEE-10 |

#### Sprint 2 (Mar 30 - Apr 12)

| Task | Agent | Priority | Relates to |
|------|-------|----------|------------|
| JWT auth + RBAC middleware | BE | Critical | DEE-2 |
| Multi-tenant middleware (schema-based) | BE | Critical | DEE-2 |
| Core DB entities: Organization, User, Patient | BE | Critical | DEE-2 |
| Auth flows UI: login, register, forgot password | FE Web | Critical | DEE-3 |
| Layout components: sidebar, header, breadcrumb | FE Web | Critical | DEE-3 |
| Patient Management wireframes | Designer | High | — |
| Staging environment setup | DevOps | High | DEE-10 |

**Phase Gate**: ✅ Dev environment running, auth working E2E, DB migrations applied

---

### Phase 1: Patient Administration — Sprint 3-5 (Apr 13 - May 24)

**Sprint Goal**: Quản lý bệnh nhân + Lịch hẹn + Admin cơ bản hoàn chỉnh

#### Sprint 3 (Apr 13 - Apr 26) — Patient Management Core

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Patient CRUD APIs (create, read, update, search) | BE | Critical | M1 |
| Patient demographics, insurance, emergency contact | BE | Critical | M1 |
| Patient list page + search + filters | FE Web | Critical | M1 |
| Patient registration form | FE Web | Critical | M1 |
| Patient detail page + tabs | FE Web | High | M1 |
| Appointment & Scheduling wireframes | Designer | High | M2 |
| Unique patient identifier (MPI) | BE | High | M1 |

**MVP Features delivered**: M1 #1-7, #25

#### Sprint 4 (Apr 27 - May 10) — Patient Extended + Scheduling Core

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Medical history, family history, allergies APIs | BE | Critical | M1 |
| Current medications API | BE | High | M1 |
| Patient timeline API | BE | High | M1 |
| Medical history, allergies UI tabs | FE Web | Critical | M1 |
| Patient photo, document upload | FE Web | High | M1 |
| Doctor schedule management API | BE | High | M2 |
| Appointment booking API | BE | High | M2 |
| Doctor schedule UI | FE Web | High | M2 |
| EMR Clinical wireframes | Designer | High | M3 |

**MVP Features delivered**: M1 #8-13, #18; M2 #1-3

#### Sprint 5 (May 11 - May 24) — Scheduling + Admin

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Appointment cancel, reschedule, reminders API | BE | High | M2 |
| Queue management API | BE | High | M2 |
| Check-in/check-out flow API | BE | High | M2 |
| Appointment calendar UI (day/week/month views) | FE Web | High | M2 |
| Queue display + check-in UI | FE Web | High | M2 |
| User management API (CRUD, roles, permissions) | BE | High | M10 |
| Organization & department setup API | BE | High | M10 |
| Admin panel: users, roles, org structure | FE Web | High | M10 |
| Prescription wireframes | Designer | High | M4 |

**MVP Features delivered**: M2 #4-6, #10, #15-16, #18, #28; M10 #1-7

**Phase Gate**: ✅ Patient registration E2E, Appointment booking E2E, Admin panel functional

---

### Phase 2: Core Clinical — Sprint 6-8 (May 25 - Jul 5)

**Sprint Goal**: EMR clinical workflow + Prescription + Security foundation

#### Sprint 6 (May 25 - Jun 7) — Clinical EMR Core

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Encounter/visit creation API | BE | Critical | M3 |
| SOAP Note API (structured data) | BE | Critical | M3 |
| Vital signs API | BE | Critical | M3 |
| ICD-10 code lookup + diagnosis API | BE | Critical | M3 |
| Encounter list + creation UI | FE Web | Critical | M3 |
| SOAP Note editor (rich text + structured) | FE Web | Critical | M3 |
| Vital signs input form | FE Web | Critical | M3 |
| Billing wireframes | Designer | High | M7 |

**MVP Features delivered**: M3 #1-2, #5-6, #8

#### Sprint 7 (Jun 8 - Jun 21) — Clinical Extended + Prescription

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Clinical templates API | BE | High | M3 |
| Problem list API | BE | High | M3 |
| Clinical alerts (allergies, drug interactions) | BE | Critical | M3 |
| Treatment plan API | BE | High | M3 |
| Clinical template selector UI | FE Web | High | M3 |
| Problem list + clinical alerts UI | FE Web | Critical | M3 |
| ePrescription API (create, drug catalog, dose calc) | BE | Critical | M4 |
| Drug interaction check API | BE | Critical | M4 |
| Allergy check on prescribe | BE | Critical | M4 |
| Prescription form UI | FE Web | Critical | M4 |
| Drug search + interaction warnings UI | FE Web | Critical | M4 |

**MVP Features delivered**: M3 #3-4, #7, #11-15; M4 #1-5

#### Sprint 8 (Jun 22 - Jul 5) — Prescription Extended + Security + Billing Basic

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Prescription templates, refill, cancel API | BE | High | M4 |
| Pharmacy dispensing workflow API | BE | High | M4 |
| Prescription print API | BE | High | M4 |
| Prescription history, dispensing UI | FE Web | High | M4 |
| Print prescription UI | FE Web | High | M4 |
| MFA implementation | BE | High | M16 |
| Immutable audit trail | BE | High | M16 |
| Data encryption at rest + in transit | DevOps | High | M16 |
| Session management + timeout | BE | High | M16 |
| Basic billing: service catalog, invoice creation API | BE | High | M7 |
| Payment recording API | BE | High | M7 |
| Invoice list + creation UI | FE Web | High | M7 |

**MVP Features delivered**: M4 #6-10, #12, #20; M16 #1-5, #17; M7 #1-3, #6-7

**Phase Gate**: ✅ Full clinical encounter E2E (patient → appointment → encounter → SOAP → prescription → billing), Security baseline

---

### Phase 3: MVP Completion — Sprint 9-10 (Jul 6 - Jul 31)

**Sprint Goal**: Integration testing, BHXH basic, billing complete, bug fixes, UAT ready

#### Sprint 9 (Jul 6 - Jul 19) — Billing + BHXH + Integration

| Task | Agent | Priority | Module |
|------|-------|----------|--------|
| Insurance claim processing API | BE | High | M7 |
| Payment methods (cash, card, QR) | BE | High | M7 |
| Revenue dashboard API | BE | Medium | M7 |
| Billing summary + insurance UI | FE Web | High | M7 |
| Revenue dashboard UI | FE Web | Medium | M7 |
| BHXH XML 4210 claim submission API | BE | High | M13 |
| BHXH insurance verification API | BE | High | M13 |
| Compliance dashboard | FE Web | Medium | M16 |
| BHXH integration UI | FE Web | High | M13 |
| Load testing + performance tuning | DevOps | High | — |

**MVP Features delivered**: M7 #9-11, #15, #8; M13 #6, #9; M16 #12

#### Sprint 10 (Jul 20 - Jul 31) — Stabilization & UAT (1.5 weeks)

| Task | Agent | Priority | Notes |
|------|-------|----------|-------|
| E2E integration testing | BE + FE | Critical | Full clinical workflow |
| Bug fixes from testing | BE + FE | Critical | P0/P1 bugs only |
| Performance optimization | DevOps + BE | High | API response <500ms |
| Data migration tools (if needed) | BE | Medium | Import from legacy |
| UAT environment setup | DevOps | High | — |
| User documentation | FE Web | Medium | Quick start guide |
| Security audit | Code Review | High | OWASP top 10 |
| Go-live readiness checklist | PM | Critical | — |

**Phase Gate**: ✅ All critical bugs fixed, Performance targets met, Security audit passed, UAT sign-off

---

## 4. Module-Feature Priority Matrix (MVP)

### Module 1: Quản lý bệnh nhân — 20/30 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-7 (CRUD, search, demographics, insurance, emergency) | S3 |
| Must Have | #8-11 (medical history, family, allergies, medications) | S4 |
| Should Have | #12-13, #18, #25 (photo, documents, timeline, unique ID) | S4 |
| Could Have | #16-17, #24, #30 (tags, notes, QR, status) | S5 |

### Module 2: Lịch hẹn — 15/30 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-5 (doctor schedule, booking, cancel, reschedule) | S4-5 |
| Must Have | #10, #15-16 (queue, check-in/out) | S5 |
| Should Have | #6, #14, #18, #22, #28 (SMS, confirm, calendar, classify, status) | S5 |
| Could Have | #8, #27 (waitlist, dashboard) | S5 |

### Module 3: Bệnh án điện tử — 25/60 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-2, #5-6, #8 (encounter, SOAP, diagnosis, ICD, vitals) | S6 |
| Must Have | #3-4, #7, #11-15 (templates, problem list, alerts, CDS, treatment) | S7 |
| Should Have | #9, #17-19, #24-25, #29 (physical exam, discharge, referral, summary, timeline, audit) | S7-8 |

### Module 4: Đơn thuốc & Dược — 15/40 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-5 (ePrescription, catalog, dose calc, interactions, allergies) | S7 |
| Must Have | #6-7, #9, #12 (templates, refill, approval, dispensing) | S8 |
| Should Have | #10, #15, #20 (history, dispensing, print) | S8 |

### Module 7: Thanh toán — 10/25 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-3, #6-7 (catalog, pricing, invoice, billing, payment) | S8 |
| Should Have | #8-11, #15 (payment methods, insurance, claims, dashboard) | S9 |

### Module 10: Quản trị — 10/15 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-7 (users, roles, permissions, audit, org, clinic, dept) | S5 |
| Should Have | #8-10 (config, templates, master data) | S5 |

### Module 13: Tích hợp — 5/25 features (MVP minimum)

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #6, #9 (BHXH XML 4210, insurance portal) | S9 |
| Should Have | #11-12, #13 (SMS, email, SSO) | S9 |

### Module 16: Bảo mật — 10/20 features

| Priority | Features (by #) | Sprint |
|----------|----------------|--------|
| Must Have | #1-5 (RBAC, MFA, encryption, audit trail) | S8 |
| Should Have | #6, #12, #17 (consent, compliance dashboard, session mgmt) | S8-9 |

---

## 5. Risk Register

| # | Risk | Impact | Prob. | Mitigation |
|---|------|--------|-------|------------|
| 1 | Tight MVP timeline (18 weeks for ~130 features) | High | High | Strict scope control, no gold-plating, cut features early |
| 2 | BHXH XML 4210 integration complexity | High | Medium | Start research Sprint 4, mock services early |
| 3 | Multi-tenant data isolation bugs | Critical | Medium | Dedicated security testing each sprint, tenant-aware tests |
| 4 | Clinical workflow gaps discovered in UAT | High | Medium | Involve clinical advisors from Sprint 3 |
| 5 | Agent task reassignment blocked (DEE-11) | Medium | High | Escalate to board for permissions |
| 6 | ICD-10/drug database seeding | Medium | Medium | Source open datasets early (Sprint 2) |
| 7 | Performance under concurrent users | High | Medium | Load test from Sprint 8 |

---

## 6. Post-MVP Roadmap (Aug - Dec 2026)

| Phase | Modules | Timeline |
|-------|---------|----------|
| Phase 4 | M5 Xét nghiệm + M6 CĐHA | Aug-Sep 2026 |
| Phase 5 | M8 Tồn kho + M9 Báo cáo + M7 Billing complete | Sep-Oct 2026 |
| Phase 6 | M11 Khám từ xa + M12 Patient Portal + M13 Full Integration | Oct-Nov 2026 |
| Phase 7 | M14 Điều dưỡng + M15 Phòng mổ + remaining features | Nov-Dec 2026 |

---

## 7. Mapping to Existing Tasks (DEE-*)

| Existing Task | Phase | Sprint | Status |
|---------------|-------|--------|--------|
| DEE-2: Backend infrastructure | Phase 0 | S1-2 | todo → needs reassign to BE |
| DEE-3: Frontend foundation | Phase 0 | S1-2 | todo → needs reassign to FE Web |
| DEE-4: Patient management | Phase 1 | S3-4 | todo |
| DEE-5: Clinical encounters | Phase 2 | S6-7 | todo |
| DEE-8: Appointment scheduling | Phase 1 | S4-5 | todo |
| DEE-9: Billing & BHXH | Phase 2-3 | S8-9 | todo |
| DEE-6: Vietnam compliance (QCVN) | Phase 2 | S8 | todo |
| DEE-7: FHIR R4 & HL7 | Post-MVP | Phase 6 | todo |
| DEE-10: Docker/K8s deployment | Phase 0 | S1-2 | todo |

**Note**: DEE-7 (FHIR R4 full implementation) moved to post-MVP. MVP focuses on BHXH integration only.

---

## 8. Definition of Done (per Sprint)

- [ ] Code reviewed and approved by Code Review agent
- [ ] Unit tests passing (>80% coverage for new code)
- [ ] E2E tests for critical paths
- [ ] No P0/P1 bugs open
- [ ] API documentation updated
- [ ] Deployed to staging
- [ ] Multi-tenant isolation verified

## 9. Sprint Ceremonies

| Ceremony | Frequency | Duration |
|----------|-----------|----------|
| Sprint Planning | Every 2 weeks (Monday) | 2h |
| Daily Standup | Daily | 15 min |
| Sprint Review/Demo | Every 2 weeks (Friday) | 1h |
| Retrospective | Every 2 weeks (Friday) | 1h |
| Backlog Grooming | Weekly (Wednesday) | 1h |

---

## 10. Immediate Next Actions

1. **[BLOCKED]** Board cần grant `tasks:assign` permission hoặc manually reassign DEE-2 → BE, DEE-3 → FE Web
2. **[READY]** DevOps bắt đầu Docker + CI/CD setup (DEE-10)
3. **[READY]** Designer bắt đầu design system
4. **[PENDING]** Sau khi DEE-2, DEE-3 reassigned → Phase 0 Sprint 1 bắt đầu ngay
5. **[TODO]** Source ICD-10 + drug database cho Vietnam market
6. **[TODO]** Thu thập BHXH XML 4210 specification chi tiết
