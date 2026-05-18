# HOSTING_NOTIFICATION_EXPIRED

> Akhashan Backend — Frontend Integration Plan for Hosting Expiration Notification System
> Last updated: 2026-05-18

---

## Table of Contents

1. [Overview](#1-overview)
2. [Architecture](#2-architecture)
3. [Database Schema](#3-database-schema)
4. [Backend Implementation](#4-backend-implementation)
5. [Email Template](#5-email-template)
6. [API Endpoints](#6-api-endpoints)
7. [Cron Job Logic](#7-cron-job-logic)
8. [Frontend Integration](#8-frontend-integration)
9. [Environment Variables](#9-environment-variables)
10. [Error Handling & Edge Cases](#10-error-handling--edge-cases)
11. [TypeScript Interfaces](#11-typescript-interfaces)

---

## 1. Overview

This feature allows the admin to set a **hosting expiration date**. The system will automatically send an **Arabic email notification** to the admin (`ADMIN_MAIL` from `.env`) **5 days before** the hosting expires, reminding them to renew.

### Key Requirements

- Admin can **set/update** the hosting expiration date via API
- A **daily cron job** checks if any hosting record is expiring in exactly 5 days
- Email is sent **in Arabic**, addressed to **عبدالله**
- Email includes the **remaining days** count (5) and the **expiration date**
- Notification is sent **only once** per hosting cycle (tracked via `last_notified_at`)
- After the hosting expires and is renewed, the cycle resets

---

## 2. Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Admin                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Hosting Settings Page                                 │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │  Expiration Date Picker (datetime-local)         │  │  │
│  │  │  [Save] button → PUT /api/admin/hosting-config   │  │  │
│  │  │  [Get Current] → GET /api/admin/hosting-config   │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Backend (NestJS)                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  HostingConfigModule                                   │  │
│  │  ├── HostingConfigController (GET, PUT)                │  │
│  │  ├── HostingConfigService (CRUD + notification logic)  │  │
│  │  └── HostingConfig schema (TypeORM entity)             │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  HostingNotificationTask (Cron Job)                    │  │
│  │  └── @Cron('0 9 * * *') — runs daily at 9:00 AM       │  │
│  │      └── Checks for expiring hosting → sends email     │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  MailService                                           │  │
│  │  └── sendHostingExpiryNotification()                   │  │
│  │      └── Uses EJS template (Arabic, RTL)              │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PostgreSQL Database                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  hosting_config (single-row table)                     │  │
│  │  ├── id (PK)                                           │  │
│  │  ├── expiration_date (timestamp)                       │  │
│  │  ├── last_notified_at (timestamp, nullable)            │  │
│  │  ├── created_at, updated_at                            │  │
│  │  └── is_active (boolean, default true)                 │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Database Schema

### Entity: `HostingConfig`

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | `int` | PK, Auto-increment | Single-row config (always id=1) |
| `expiration_date` | `timestamp` | NOT NULL | Hosting expiration date |
| `last_notified_at` | `timestamp` | Nullable | Last time notification was sent |
| `is_active` | `boolean` | Default `true` | Whether hosting is currently active |
| `created_at` | `timestamp` | Default `NOW()` | Record creation time |
| `updated_at` | `timestamp` | Default `NOW()` | Last update time |

**File**: `src/hosting-config/schema/hosting-config.schema.ts`

---

## 4. Backend Implementation

### New Module Structure

```
src/
  hosting-config/
    schema/
      hosting-config.schema.ts        # TypeORM entity
    dto/
      create-hosting-config.dto.ts    # For seeding
      update-hosting-config.dto.ts    # For updating expiration date
    hosting-config.module.ts
    hosting-config.controller.ts
    hosting-config.service.ts
  hosting-notification/
    hosting-notification.task.ts      # Cron job
```

### Dependencies to Install

```bash
pnpm add @nestjs/schedule
```

### Module Registration

Add to `app.module.ts`:

```typescript
import { ScheduleModule } from '@nestjs/schedule';
import { HostingConfigModule } from './hosting-config/hosting-config.module';

@Module({
  imports: [
    // ... existing imports
    ScheduleModule.forRoot(),
    HostingConfigModule,
  ],
})
```

---

## 5. Email Template

### File: `src/mail/templates/hosting-expiry-notification.ejs`

- **Language**: Arabic (`lang="ar"`, `dir="rtl"`)
- **Font**: Uses system Arabic-friendly fonts (`'Segoe UI', Tahoma, Arial, sans-serif`)
- **Design**: Matches existing Akhashan brand (dark green `#13302A`, gold `#D4A843`)
- **Content**:
  - Greeting: مرحباً عبدالله
  - Message: تنبيه بانتهاء الاستضافة
  - Expiration date displayed prominently
  - Remaining days count (5 أيام)
  - CTA button: تجدد الاستضافة الآن
  - Footer: Akhashan Platform branding

### Email Subject

```
تنبيه: استضافة الموقع ستنتهي خلال 5 أيام
```

---

## 6. API Endpoints

### Base Path: `/api/admin/hosting-config`
**Auth**: JWT + Admin role required

#### 6.1 Get Hosting Config

| Method | URL |
|---|---|
| `GET` | `/api/admin/hosting-config` |

**Response (200):**
```json
{
  "id": 1,
  "expiration_date": "2026-06-15T00:00:00.000Z",
  "last_notified_at": null,
  "is_active": true,
  "createdAt": "2026-05-18T10:00:00.000Z",
  "updatedAt": "2026-05-18T10:00:00.000Z"
}
```

**Response (404):** If no config exists — frontend should call seed endpoint.

#### 6.2 Update Hosting Config (Set Expiration Date)

| Method | URL |
|---|---|
| `PUT` | `/api/admin/hosting-config` |

**Request Body:**
```json
{
  "expiration_date": "2026-06-15T00:00:00.000Z",
  "is_active": true
}
```

**Response (200):** Updated `HostingConfig` object.

**Frontend Integration Notes:**
- All fields are optional — send only what you want to update
- Setting `is_active: true` with a new `expiration_date` resets `last_notified_at` to `null` (allows re-notification for new cycle)
- Setting `is_active: false` disables notifications
- Uses atomic upsert — safe for concurrent requests

#### 6.3 Seed Hosting Config

| Method | URL |
|---|---|
| `POST` | `/api/admin/hosting-config/seed` |

**Response (201):** `HostingConfig` with default values (expiration_date = 30 days from now, is_active = true).

**Frontend Integration Notes:**
- Idempotent — safe to call multiple times
- Only creates data if no row exists
- Use this if GET returns 404

---

## 7. Cron Job Logic

### Schedule: Daily at 9:00 AM (server timezone)

```typescript
@Cron('0 9 * * *')  // Every day at 9:00 AM
async checkExpiringHosting(): Promise<void>
```

### Logic Flow

```
1. Fetch the hosting config record from DB
2. If no record or is_active = false → exit
3. Calculate days until expiration:
   daysRemaining = ceil((expiration_date - now) / (24 * 60 * 60 * 1000))
4. If daysRemaining === 5 AND last_notified_at is null OR was sent for a different cycle:
   a. Send Arabic email to ADMIN_MAIL
   b. Update last_notified_at = NOW()
   c. Log the notification event
5. If daysRemaining <= 0 AND is_active = true:
   a. Optionally set is_active = false (hosting expired)
   b. Log expiration event
```

### Notification Prevention (No Duplicate Emails)

- `last_notified_at` tracks when the last notification was sent
- A notification is only sent if:
  - `daysRemaining === 5`, AND
  - `last_notified_at` is `null`, OR the `expiration_date` has changed since the last notification
- When the admin updates the `expiration_date`, `last_notified_at` is reset to `null`

---

## 8. Frontend Integration

### 8.1 Recommended UI

Create a **Hosting Settings** page in the admin dashboard with:

```
┌─────────────────────────────────────────────────┐
│  Hosting Settings                                │
├─────────────────────────────────────────────────┤
│                                                  │
│  Expiration Date                                 │
│  ┌──────────────────────────────────────────┐   │
│  │  [📅 2026-06-15 00:00]                   │   │
│  └──────────────────────────────────────────┘   │
│                                                  │
│  Status:  [● Active]  [○ Inactive]              │
│                                                  │
│  Last Notification:  Not sent yet                │
│  Next Notification:  2026-06-10 (in 5 days)     │
│                                                  │
│  ┌──────────────────────────────────────────┐   │
│  │          Save Changes                    │   │
│  └──────────────────────────────────────────┘   │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 8.2 Data Flow

```
Page Load:
  GET /api/admin/hosting-config
  → Display expiration_date in date picker
  → Display is_active status
  → Calculate and show "days remaining" and "next notification date"

User Updates:
  User picks new date → clicks Save
  PUT /api/admin/hosting-config { expiration_date: "...", is_active: true }
  → Show success toast
  → Refresh the displayed data

If GET returns 404:
  POST /api/admin/hosting-config/seed
  → Then GET again
```

### 8.3 Computed Fields (Frontend)

The frontend should compute these values from the API response:

```typescript
const now = new Date();
const expirationDate = new Date(config.expiration_date);
const daysRemaining = Math.ceil(
  (expirationDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
);
const nextNotificationDate = new Date(expirationDate);
nextNotificationDate.setDate(nextNotificationDate.getDate() - 5);
```

---

## 9. Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ADMIN_MAIL` | Yes | Admin email for notifications (already in use) |
| `MAIL_HOST` | Yes | SMTP host (already in use) |
| `MAIL_PORT` | Yes | SMTP port (already in use) |
| `MAIL_USER` | Yes | SMTP username (already in use) |
| `MAIL_PASS` | Yes | SMTP password (already in use) |
| `MAIL_FROM` | Yes | Sender email (already in use) |
| `FRONTEND_URL` | Yes | Frontend URL for CTA links (already in use) |

**No new environment variables required.**

---

## 10. Error Handling & Edge Cases

| Scenario | Behavior |
|---|---|
| No hosting config exists | Cron job exits silently; frontend gets 404 → calls seed |
| `ADMIN_MAIL` not set | Email is skipped; warning logged |
| `expiration_date` is in the past | `is_active` set to `false`; no notification sent |
| `expiration_date` is updated after notification was sent | `last_notified_at` reset to `null`; notification will fire again for new cycle |
| Email sending fails | Error logged; `last_notified_at` NOT updated (will retry next day) |
| Multiple instances running | Only one sends email (DB-level `last_notified_at` check prevents duplicates) |
| Timezone mismatch | Cron uses server timezone; dates stored as UTC; comparison uses UTC |

---

## 11. TypeScript Interfaces

```typescript
// ── Hosting Config ────────────────────────────────────────────
interface HostingConfig {
  id: number;
  expiration_date: string;     // ISO 8601 date string
  last_notified_at: string | null;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UpdateHostingConfigRequest {
  expiration_date?: string;    // ISO 8601 date string
  is_active?: boolean;
}

// ── Frontend Computed Values ──────────────────────────────────
interface HostingConfigWithComputed extends HostingConfig {
  days_remaining: number;
  next_notification_date: string | null;  // null if already notified or expired
  is_expired: boolean;
}
```

---

## Quick Reference: All Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/admin/hosting-config` | JWT + Admin | Get current hosting config |
| `PUT` | `/api/admin/hosting-config` | JWT + Admin | Update expiration date / status |
| `POST` | `/api/admin/hosting-config/seed` | JWT + Admin | Seed default hosting config |

---

## Implementation Checklist

- [ ] Install `@nestjs/schedule`
- [ ] Create `hosting-config` module (schema, DTOs, service, controller)
- [ ] Create `hosting-notification.task.ts` with cron job
- [ ] Create Arabic email template (`hosting-expiry-notification.ejs`)
- [ ] Add `sendHostingExpiryNotification()` to `MailService`
- [ ] Register `ScheduleModule` and `HostingConfigModule` in `app.module.ts`
- [ ] Test cron job logic manually
- [ ] Test email delivery
- [ ] Test edge cases (past dates, null ADMIN_MAIL, duplicate prevention)
