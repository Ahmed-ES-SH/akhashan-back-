# Work Plan: Home Page Content Management System

## Tech Stack Context

- **Framework**: NestJS 11
- **ORM**: TypeORM with PostgreSQL
- **Auth**: JWT-based with guards already in place
- **Validation**: class-validator + class-transformer
- **API Docs**: @nestjs/swagger

---

## Phase 1: Database Entities (7 Tables)

### 1.1 `HomePageContent` Entity

- Single-row table (`id = 1`)
- All bilingual fields (`_en` / `_ar`)
- Sections: Hero, Stats, Licensing, Process, Services header, Countries header
- **Use two separate fields**: `hero_background_image_en` and `hero_background_image_ar`

### 1.2 `StatItem` Entity

- FK → `HomePageContent` (ManyToOne)
- Fields: `icon`, `target`, `suffix`, `label_en`, `label_ar`, `sort_order`

### 1.3 `LicensingItem` Entity

- FK → `HomePageContent` (ManyToOne)
- Fields: `icon`, `title_en/ar`, `desc_en/ar`, `tag_en/ar`, `sort_order`

### 1.4 `ProcessStep` Entity

- FK → `HomePageContent` (ManyToOne)
- Fields: `step_number`, `title_en/ar`, `desc_en/ar`, `sort_order`

### 1.5 `Service` Entity

- Independent table
- Fields: `icon`, `title_en/ar`, `desc_en/ar`, `button_label_en/ar`, `metric_value`, `metric_suffix`, `metric_label_en/ar`, `is_active`, `sort_order`

### 1.6 `ContactMessage` Entity

- Fields: `name`, `email`, `phone`, `service`, `country`, `message`, `status` (enum: new/read/replied/archived), `created_at`, `updated_at`

### 1.7 `Country` Entity

- Independent table
- Fields: `flag_emoji`, `name_en/ar`, `specialty`, `region` (enum: asia/africa), `workers_label`, `is_active`, `sort_order`

---

## Phase 2: DTOs (Validation)

Create DTOs for each entity:

- **CreateDTO / UpdateDTO** for each resource
- Use `class-validator` decorators (`@IsString`, `@IsOptional`, `@IsEnum`, `@IsInt`, `@IsBoolean`, `@MaxLength`, etc.)
- **ContactMessage**: `StatusUpdateDTO` with enum validation
- Support partial updates where appropriate
- **HTML Sanitization DTO**: For `hero_heading_en/ar` and `hero_description_en/ar`, add sanitization using a library like `sanitize-html` or `xss` to strip dangerous tags while preserving allowed HTML (`<br>`, `<span>`, `<strong>`, `<em>`)

---

## Phase 3: Modules Structure

Generate 6 feature modules:

```
src/
  home-page-content/
    entities/
    dto/
    home-page-content.controller.ts
    home-page-content.module.ts
    home-page-content.service.ts
  stat-items/
  licensing-items/
  process-steps/
  services/
  contact-messages/
  countries/
```

Each module includes:

- Entity (shared in `entities/`)
- DTOs (in `dto/`)
- Service (CRUD logic)
- Controller (REST endpoints)
- Module (TypeOrmModule.forFeature + imports)

---

## Phase 4: Admin API Endpoints

### 4.1 Home Page Content

- `GET /api/admin/home-page-content` → Returns single row + nested child items (stats, licensing, process)
- `PUT /api/admin/home-page-content` → Updates the single row
- `POST /api/admin/home-page-content/seed` → Seeds initial data (idempotent)

### 4.2 Stat Items

- `GET /api/admin/stat-items` → List all, ordered by `sort_order`
- `POST /api/admin/stat-items` → Create
- `PUT /api/admin/stat-items/:id` → Update
- `DELETE /api/admin/stat-items/:id` → Delete
- `PATCH /api/admin/stat-items/:id/reorder` → Update `sort_order`

### 4.3 Licensing Items

- Same CRUD pattern as Stat Items

### 4.4 Process Steps

- Same CRUD pattern as Stat Items

### 4.5 Services

- `GET /api/admin/services` → List with pagination
- `POST /api/admin/services` → Create
- `PUT /api/admin/services/:id` → Update
- `DELETE /api/admin/services/:id` → Delete
- `PATCH /api/admin/services/:id/toggle` → Toggle `is_active`
- `PATCH /api/admin/services/:id/reorder` → Reorder

### 4.6 Contact Messages

- `GET /api/admin/contact-messages` → Paginated, filterable by `status`
- `GET /api/admin/contact-messages/:id` → Single message detail
- `PATCH /api/admin/contact-messages/:id/status` → Update status
- `DELETE /api/admin/contact-messages/:id` → Delete

### 4.7 Countries

- Same pattern as Services (CRUD + toggle + reorder)

---

## Phase 5: Public API Endpoints

### 5.1 Public Controller (no auth required)

- `GET /api/home-page-content?locale=en|ar` → Returns content filtered by locale, with nested child items
- `GET /api/services?locale=en|ar` → Returns only `is_active=true` services
- `GET /api/countries?locale=en|ar` → Returns only `is_active=true` countries
- `POST /api/contact` → Submit contact form (with validation, throttle protection)

---

## Phase 6: Auth & Guards

- All `/api/admin/*` routes protected by `JwtAuthGuard` + `RolesGuard` (admin role only)
- All `/api/*` public routes are unprotected
- Use existing guards from `src/auth/guards/`

---

## Phase 7: Seed Script

- Create a seed service/command that:
  - Checks if `HomePageContent` row exists (id=1)
  - If not, creates it with default content
  - Seeds child tables (stat_items, licensing_items, process_steps)
  - Seeds services and countries tables
  - Idempotent — safe to run multiple times

---

## Phase 8: App Module Integration

- Import all 6 feature modules into `AppModule`
- Ensure TypeORM `autoLoadEntities: true` picks up all entities
- Register Swagger documentation for all endpoints

---

## Phase 9: Response Shaping for Public API

### 9.1 Locale-Filtered Responses

Public API should return only locale-specific fields to reduce payload size:

**Example response for `GET /api/home-page-content?locale=en`:**

```json
{
  "hero": {
    "background_image": "/Hero-image.webp",
    "badge": "Trusted & Certified",
    "heading": "Your text here with <br />",
    "highlight_text": "highlighted",
    "description": "Text with <span class=\"highlight\">",
    "license": "Licensed text",
    "cta_primary": "Contact Us",
    "whatsapp_number": "966XXXXXXXXX",
    "cta_whatsapp": "WhatsApp"
  },
  "stats": {
    "label": "Our Numbers",
    "heading": "...",
    "description": "...",
    "items": [
      { "icon": "FiUsers", "target": 10000, "suffix": "+", "label": "Happy Clients" }
    ]
  },
  "licensing": { ... },
  "process": { ... },
  "services_header": { ... },
  "countries_header": { ... }
}
```

### 9.2 Response DTOs

Create `ResponseDTO` classes that map DB entities to clean, locale-specific responses for the public API.

---

## Phase 10: Reorder Logic Implementation

### 10.1 Single Item Reorder

`PATCH /:id/reorder` accepts:

```json
{ "sort_order": 3 }
```

### 10.2 Bulk Reorder (Optional Enhancement)

`PATCH /reorder` accepts:

```json
{ "ids": [2, 5, 1, 3] }
```

Server assigns `sort_order` based on array position (1-indexed).

---

## Phase 11: Pagination Implementation

### 11.1 Services & Contact Messages

Use TypeORM pagination with query params:

- `?page=1&limit=20`
- Response format:

```json
{
  "data": [...],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

---

## Phase 12: Throttling & Rate Limiting

- Apply `@Throttle()` decorator to `POST /api/contact` to prevent spam
- Configure in existing `throttler.config.ts`
- Suggested limits: 5 requests per minute per IP

---

## Phase 13: Audit Logging (Optional but Recommended)

- Add `@UpdateDateColumn()` and `@CreateDateColumn()` to all entities
- Consider adding `updated_by` field for admin actions (FK to users table)

---

## Implementation Order (Recommended)

1. **Entities** (all 7) — Foundation
2. **DTOs** (Create/Update/Response) — Validation + response shaping layer
3. **Home Page Content module** — Core resource
4. **Child modules** (Stat Items, Licensing Items, Process Steps) — Similar patterns
5. **Services module** — Independent, with pagination + toggle
6. **Countries module** — Similar to Services
7. **Contact Messages module** — Read-heavy, status management
8. **Public API controller** — Locale-filtered read endpoints + contact submission
9. **Response shaping layer** — Transform DB entities to clean API responses
10. **Seed script** — Initial data population
11. **Throttling** — Protect public contact endpoint
12. **Integration & Swagger** — Wire up guards, test endpoints, document API

---

## Key Improvements Over Original Plan

1. **HTML Sanitization** — Added sanitization for hero fields to prevent XSS
2. **Response Shaping** — Dedicated phase for locale-specific response DTOs to reduce payload size
3. **Bulk Reorder** — Optional endpoint for reordering multiple items at once
4. **Pagination Standard** — Standardized response format with `data` + `meta` wrapper
5. **Throttling Config** — Explicit rate limiting on contact form submission
6. **Audit Columns** — Timestamps on all entities for tracking changes
7. **Clearer Implementation Order** — Added response shaping and throttling as explicit phases
