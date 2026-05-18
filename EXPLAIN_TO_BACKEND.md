# Backend API Specification — Home Page Content Management

## Overview

This document specifies the database tables and API endpoints needed for the admin dashboard to control all home page content. Every section's content must be editable, bilingual (EN/AR), and manageable via CRUD operations.

---

## Database Tables

### 1. `home_page_content` — Single-row table covering Hero, Stats, Licensing, Process sections

This table holds one row. All fields have `en` and `ar` variants.

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | Single row (id = 1) |

#### Hero Section Fields

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `hero_background_image` | VARCHAR(500) | YES | URL/path to hero image (currently `/hero-image-RTL.webp` for AR, `/Hero-image.webp` for EN — could be one field or two: `hero_background_image_en`, `hero_background_image_ar`) |
| `hero_badge_en` | VARCHAR(255) | NO | e.g. "Trusted & Certified" |
| `hero_badge_ar` | VARCHAR(255) | NO | e.g. "موثوق ومعتمد" |
| `hero_heading_en` | TEXT | NO | Supports HTML (`<br />`, `<span>`) |
| `hero_heading_ar` | TEXT | NO | Supports HTML |
| `hero_highlight_text_en` | VARCHAR(255) | NO | The highlighted word in heading |
| `hero_highlight_text_ar` | VARCHAR(255) | NO | |
| `hero_description_en` | TEXT | NO | Supports HTML (`<span class="highlight">`) |
| `hero_description_ar` | TEXT | NO | |
| `hero_license_en` | TEXT | NO | Licensed line |
| `hero_license_ar` | TEXT | NO | |
| `hero_cta_primary_en` | VARCHAR(100) | NO | e.g. "Contact Us" |
| `hero_cta_primary_ar` | VARCHAR(100) | NO | |
| `hero_whatsapp_number` | VARCHAR(50) | NO | Phone number for WhatsApp link (e.g. `966XXXXXXXXX`) |
| `hero_cta_whatsapp_en` | VARCHAR(100) | NO | e.g. "WhatsApp" |
| `hero_cta_whatsapp_ar` | VARCHAR(100) | NO | |

#### Stats Section Fields

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `stats_label_en` | VARCHAR(255) | NO | e.g. "Our Numbers" |
| `stats_label_ar` | VARCHAR(255) | NO | |
| `stats_heading_en` | VARCHAR(255) | NO | |
| `stats_heading_ar` | VARCHAR(255) | NO | |
| `stats_description_en` | TEXT | NO | |
| `stats_description_ar` | TEXT | NO | |

#### Licensing Section Fields

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `licensing_label_en` | VARCHAR(255) | NO | |
| `licensing_label_ar` | VARCHAR(255) | NO | |
| `licensing_heading_en` | VARCHAR(255) | NO | |
| `licensing_heading_ar` | VARCHAR(255) | NO | |
| `licensing_description_en` | TEXT | NO | |
| `licensing_description_ar` | TEXT | NO | |

#### Process Section Fields

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `process_label_en` | VARCHAR(255) | NO | |
| `process_label_ar` | VARCHAR(255) | NO | |
| `process_heading_en` | VARCHAR(255) | NO | |
| `process_heading_ar` | VARCHAR(255) | NO | |
| `process_description_en` | TEXT | NO | |
| `process_description_ar` | TEXT | NO | |

---

### 2. `stat_items` — Child table of `home_page_content`

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `home_page_content_id` | INT FK | NO | References `home_page_content.id` |
| `icon` | VARCHAR(50) | NO | e.g. "FiUsers", "FiMapPin" |
| `target` | INT | NO | Counter number (e.g. 10000) |
| `suffix` | VARCHAR(10) | NO | e.g. "+", "%" |
| `label_en` | VARCHAR(255) | NO | |
| `label_ar` | VARCHAR(255) | NO | |
| `sort_order` | INT | NO | Display order |

---

### 3. `licensing_items` — Child table of `home_page_content`

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `home_page_content_id` | INT FK | NO | References `home_page_content.id` |
| `icon` | VARCHAR(50) | NO | e.g. "FiShield", "FiCheckCircle" |
| `title_en` | VARCHAR(255) | NO | |
| `title_ar` | VARCHAR(255) | NO | |
| `desc_en` | TEXT | NO | |
| `desc_ar` | TEXT | NO | |
| `tag_en` | VARCHAR(100) | NO | Badge tag label |
| `tag_ar` | VARCHAR(100) | NO | |
| `sort_order` | INT | NO | Display order |

---

### 4. `process_steps` — Child table of `home_page_content`

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `home_page_content_id` | INT FK | NO | References `home_page_content.id` |
| `step_number` | INT | NO | Step number (1, 2, 3, 4) |
| `title_en` | VARCHAR(255) | NO | |
| `title_ar` | VARCHAR(255) | NO | |
| `desc_en` | TEXT | NO | |
| `desc_ar` | TEXT | NO | |
| `sort_order` | INT | NO | Display order |

---

### 5. `services` — Independent table (one-to-many)

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `icon` | VARCHAR(50) | NO | e.g. "FiUsers", "FiBriefcase" |
| `title_en` | VARCHAR(255) | NO | |
| `title_ar` | VARCHAR(255) | NO | |
| `desc_en` | TEXT | NO | |
| `desc_ar` | TEXT | NO | |
| `button_label_en` | VARCHAR(100) | NO | e.g. "Order Service" |
| `button_label_ar` | VARCHAR(100) | NO | |
| `metric_value` | INT | YES | e.g. 500 |
| `metric_suffix` | VARCHAR(10) | YES | e.g. "+" |
| `metric_label_en` | VARCHAR(100) | YES | e.g. "placements/year" |
| `metric_label_ar` | VARCHAR(100) | YES | |
| `is_active` | BOOLEAN | NO | DEFAULT true — soft toggle to show/hide |
| `sort_order` | INT | NO | Display order |

#### Services Section Header (can be in `home_page_content` or separate)

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `services_label_en` | VARCHAR(255) | NO | Add to `home_page_content` |
| `services_label_ar` | VARCHAR(255) | NO | |
| `services_heading_en` | VARCHAR(255) | NO | Add to `home_page_content` |
| `services_heading_ar` | VARCHAR(255) | NO | |
| `services_description_en` | TEXT | NO | Add to `home_page_content` |
| `services_description_ar` | TEXT | NO | Add to `home_page_content` |

---

### 6. `contact_messages` — Stores submitted contact form messages (read-only for admin)

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `name` | VARCHAR(255) | NO | |
| `email` | VARCHAR(255) | NO | |
| `phone` | VARCHAR(50) | NO | |
| `service` | VARCHAR(255) | YES | Selected service name |
| `country` | VARCHAR(100) | YES | Selected country name |
| `message` | TEXT | YES | |
| `status` | ENUM('new','read','replied','archived') | NO | DEFAULT 'new' |
| `created_at` | TIMESTAMP | NO | DEFAULT CURRENT_TIMESTAMP |
| `updated_at` | TIMESTAMP | NO | DEFAULT CURRENT_TIMESTAMP ON UPDATE |

---

### 7. `countries` — Independent table (one-to-many)

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `id` | INT PK AUTO_INCREMENT | NO | |
| `flag_emoji` | VARCHAR(10) | NO | e.g. "🇵🇭" |
| `name_en` | VARCHAR(100) | NO | |
| `name_ar` | VARCHAR(100) | NO | |
| `specialty` | VARCHAR(255) | NO | e.g. "Domestic Workers & Healthcare" |
| `region` | ENUM('asia','africa') | NO | |
| `workers_label` | VARCHAR(100) | NO | e.g. "15+ year partnership" |
| `is_active` | BOOLEAN | NO | DEFAULT true |
| `sort_order` | INT | NO | Display order |

#### Countries Section Header (add to `home_page_content`)

| Column | Type | Nullable | Notes |
|---|---|---|---|
| `countries_label_en` | VARCHAR(255) | NO | Add to `home_page_content` |
| `countries_label_ar` | VARCHAR(255) | NO | |
| `countries_heading_en` | VARCHAR(255) | NO | Add to `home_page_content` |
| `countries_heading_ar` | VARCHAR(255) | NO | |
| `countries_description_en` | TEXT | NO | Add to `home_page_content` |
| `countries_description_ar` | TEXT | NO | |

---

## API Endpoints

### Home Page Content (single-row CRUD)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/home-page-content` | Fetch all home page content (hero, stats, licensing, process headers + child items) |
| `PUT` | `/api/admin/home-page-content` | Update home page content fields |
| `POST` | `/api/admin/home-page-content/seed` | Seed initial data (run once) |

### Stat Items

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/stat-items` | List all stat items |
| `POST` | `/api/admin/stat-items` | Create new stat item |
| `PUT` | `/api/admin/stat-items/:id` | Update stat item |
| `DELETE` | `/api/admin/stat-items/:id` | Delete stat item |
| `PATCH` | `/api/admin/stat-items/:id/reorder` | Reorder (update sort_order) |

### Licensing Items

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/licensing-items` | List all licensing items |
| `POST` | `/api/admin/licensing-items` | Create new licensing item |
| `PUT` | `/api/admin/licensing-items/:id` | Update licensing item |
| `DELETE` | `/api/admin/licensing-items/:id` | Delete licensing item |
| `PATCH` | `/api/admin/licensing-items/:id/reorder` | Reorder |

### Process Steps

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/process-steps` | List all process steps |
| `POST` | `/api/admin/process-steps` | Create new process step |
| `PUT` | `/api/admin/process-steps/:id` | Update process step |
| `DELETE` | `/api/admin/process-steps/:id` | Delete process step |
| `PATCH` | `/api/admin/process-steps/:id/reorder` | Reorder |

### Services

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/services` | List all services (with pagination) |
| `POST` | `/api/admin/services` | Create new service |
| `PUT` | `/api/admin/services/:id` | Update service |
| `DELETE` | `/api/admin/services/:id` | Delete service (or set `is_active = false`) |
| `PATCH` | `/api/admin/services/:id/toggle` | Toggle active/inactive |
| `PATCH` | `/api/admin/services/:id/reorder` | Reorder |

### Contact Messages

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/contact-messages` | List all messages (with pagination, filter by status) |
| `GET` | `/api/admin/contact-messages/:id` | View single message detail |
| `PATCH` | `/api/admin/contact-messages/:id/status` | Update status (new → read → replied → archived) |
| `DELETE` | `/api/admin/contact-messages/:id` | Delete message |

### Countries

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/countries` | List all countries |
| `POST` | `/api/admin/countries` | Create new country |
| `PUT` | `/api/admin/countries/:id` | Update country |
| `DELETE` | `/api/admin/countries/:id` | Delete country (or set `is_active = false`) |
| `PATCH` | `/api/admin/countries/:id/toggle` | Toggle active/inactive |
| `PATCH` | `/api/admin/countries/:id/reorder` | Reorder |

### Public API (for frontend consumption)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/home-page-content?locale=en|ar` | Fetch all home page content for the specified locale (used by frontend components) |
| `GET` | `/api/services?locale=en|ar` | Fetch active services for the specified locale |
| `GET` | `/api/countries?locale=en|ar` | Fetch active countries for the specified locale |
| `POST` | `/api/contact` | Submit contact form message |

---

## Important Notes for Backend Developer

1. **Bilingual fields**: Every text field that appears in the UI has an `_en` and `_ar` variant. The frontend will request content by `locale` and render the matching language.

2. **HTML content**: `hero_heading`, `hero_description` support inline HTML (`<br />`, `<span class="highlight">`). Store as-is; frontend uses `dangerouslySetInnerHTML`.

3. **Icons**: Icon names are React-Icons identifiers (e.g., `FiUsers`, `FiShield`). Store as strings; frontend maps them dynamically.

4. **Hero image**: Currently uses two different images per locale (`/hero-image-RTL.webp` for AR, `/Hero-image.webp` for EN). Backend should support either:
   - Two fields: `hero_background_image_en`, `hero_background_image_ar`
   - Or one field with the convention that admin uploads both versions

5. **WhatsApp number**: Stored as a single value (no locale variant). Frontend constructs the link as `https://wa.me/{number}`.

6. **Sort order**: All list-based tables (stat_items, licensing_items, process_steps, services, countries) have a `sort_order` column for admin-controlled display ordering.

7. **Soft delete**: Prefer `is_active` boolean over hard DELETE for services and countries, so data can be restored.

8. **Contact messages**: Read-only from admin perspective — no edit, only status changes and deletion.

9. **Seed data**: Provide a seed/migration script that populates all tables with the current content from `translations/en.json` and `translations/ar.json` as the initial dataset.

10. **Frontend integration**: After these endpoints are ready, the frontend will:
    - Replace `useTranslation("home")` calls with API fetches to `/api/home-page-content?locale=...`
    - Components will receive data via props from `page.tsx` (which fetches from the public API)
    - Contact form submission will POST to `/api/contact` instead of the current hook-based approach
