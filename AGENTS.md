# AGENTS.md — Project Reference for AI Agents

## Project Overview

**Name**: Akhashan Backend  
**Type**: REST API for Home Page Content Management System  
**Package Manager**: `pnpm`

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | NestJS 11 |
| **Language** | TypeScript (strict mode) |
| **ORM** | TypeORM with PostgreSQL |
| **Auth** | JWT + Passport (`JwtAuthGuard`, `RolesGuard`) |
| **Validation** | `class-validator` + `class-transformer` |
| **API Docs** | `@nestjs/swagger` |
| **Sanitization** | `xss` (for HTML fields) |
| **Rate Limiting** | `@nestjs/throttler` |
| **Config** | Environment variables via `process.env` |

---

## Directory Structure

```
src/
  app.module.ts
  app.controller.ts
  app.service.ts
  main.ts
  config/
    database.config.ts
    throttler.config.ts
    event-emitter.config.ts
    mail.config.ts
  auth/
    guards/
      jwt-auth.guard.ts
      roles.guard.ts
    strategies/
    decorators/
    dto/
    types/
      UserRoleEnum.ts        # admin | user
      StatusEnum.ts
      userType.ts
  user/
    schema/user.schema.ts
    dto/
  common/
    dto/                     # PaginationQueryDto, PaginatedResponseDto, ReorderDto, BulkReorderDto
    utils/
      sanitize-html.util.ts  # xss-based HTML sanitization
  home-page-content/
    schema/home-page-content.schema.ts
    dto/
  stat-items/
    schema/stat-item.schema.ts
    dto/
  licensing-items/
    schema/licensing-item.schema.ts
    dto/
  process-steps/
    schema/process-step.schema.ts
    dto/
  services/
    schema/service.schema.ts
    dto/
  contact-messages/
    schema/contact-message.schema.ts   # exports ContactMessageStatus enum
    dto/
  countries/
    schema/country.schema.ts           # exports CountryRegion enum
    dto/
```

---

## Naming Conventions

| Type | Pattern | Example |
|---|---|---|
| Entity/Schema | `*.schema.ts` | `user.schema.ts` |
| DTO | `*.dto.ts` | `create-user.dto.ts` |
| Module | `*.module.ts` | `user.module.ts` |
| Controller | `*.controller.ts` | `user.controller.ts` |
| Service | `*.service.ts` | `user.service.ts` |
| Guard | `*.guard.ts` | `jwt-auth.guard.ts` |
| Utility | `*.util.ts` | `sanitize-html.util.ts` |

**Directories**: Use `schema/` for entities (NOT `entities/`). Use `dto/` for DTOs.

---

## Database

- **Type**: PostgreSQL (remote)
- **Connection**: `src/config/database.config.ts`
- **Config vars**: `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME`
- **`autoLoadEntities`**: `true` — all `.schema.ts` files with `@Entity()` are auto-registered
- **`synchronize`**: `false` — use migrations for schema changes

### Entities (7 tables)

| Entity | Table | Type | Notes |
|---|---|---|---|
| `HomePageContent` | `home_page_content` | Single-row (id=1) | All bilingual fields (`_en` / `_ar`) |
| `StatItem` | `stat_items` | ManyToOne → HomePageContent | Cascade delete |
| `LicensingItem` | `licensing_items` | ManyToOne → HomePageContent | Cascade delete |
| `ProcessStep` | `process_steps` | ManyToOne → HomePageContent | Cascade delete |
| `Service` | `services` | Independent | `is_active`, `sort_order` |
| `ContactMessage` | `contact_messages` | Independent | Status enum: `new/read/replied/archived` |
| `Country` | `countries` | Independent | Region enum: `asia/africa`, `is_active` |

### Enums

| Enum | Values | Location |
|---|---|---|
| `UserRoleEnum` | `admin`, `user` | `src/auth/types/UserRoleEnum.ts` |
| `StatusEnum` | (existing user statuses) | `src/auth/types/StatusEnum.ts` |
| `ContactMessageStatus` | `new`, `read`, `replied`, `archived` | `src/contact-messages/schema/contact-message.schema.ts` |
| `CountryRegion` | `asia`, `africa` | `src/countries/schema/country.schema.ts` |

---

## Auth & Guards

- **`JwtAuthGuard`**: Extends `AuthGuard('jwt')` — validates JWT from Authorization header or cookies
- **`RolesGuard`**: Checks user role against `@Roles()` decorator metadata
- **Usage**:
  ```ts
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRoleEnum.ADMIN)
  ```
- **User type**: `UserType` interface from `src/auth/types/userType.ts` — has `role` property

---

## Validation Patterns

- All DTOs use `class-validator` decorators
- All DTOs use `@ApiProperty()` / `@ApiPropertyOptional()` for Swagger
- String fields: `@IsString()`, `@MaxLength()`, `@IsOptional()` (for updates)
- Numeric fields: `@Type(() => Number)`, `@IsInt()`, `@Min()`
- Enums: `@IsEnum(EnumType)`
- HTML fields (hero): `@Transform()` with `sanitizeHtml()` from `src/common/utils/sanitize-html.util.ts`
- Allowed HTML tags: `<br>`, `<span>`, `<strong>`, `<em>`, `<b>`, `<i>`, `<u>`, `<p>`, `<a>`

---

## Common DTOs

Located in `src/common/dto/`:

| DTO | Purpose |
|---|---|
| `PaginationQueryDto` | `?page=1&limit=20` query params |
| `PaginatedResponseDto<T>` | `{ data: T[], meta: { total, page, limit, totalPages } }` |
| `ReorderDto` | `{ sort_order: number }` |
| `BulkReorderDto` | `{ ids: number[] }` |

---

## API Design

### Admin Endpoints (protected)
- Prefix: `/api/admin/*`
- Guards: `JwtAuthGuard` + `RolesGuard` (admin role)
- Full CRUD: GET list, POST create, PUT update, DELETE, PATCH reorder/toggle/status

### Public Endpoints (unprotected)
- Prefix: `/api/*`
- Locale filtering: `?locale=en|ar`
- Contact form: `POST /api/contact` (with throttling)

---

## Code Style Rules

1. **Explicit return types** on all public methods
2. **No `any`** — use generics, `unknown` + narrowing, or typed interfaces
3. **`readonly`** on DTO properties where appropriate
4. **Barrel exports** (`index.ts`) for each module's public surface
5. **Thin controllers** — routing + response codes only; business logic in services
6. **Services own** business logic and transaction boundaries
7. **Never import** repositories/TypeORM directly in controllers
8. **Environment variables** for all secrets — never hardcode credentials

---

## Commands

```bash
pnpm install          # Install dependencies
pnpm start:dev        # Start dev server with hot reload
pnpm build            # Build for production
pnpm start:prod       # Start production server
pnpm test             # Run tests
npx tsc --noEmit      # Type-check without emitting
```

---

## Key Files

| File | Purpose |
|---|---|
| `src/main.ts` | Application bootstrap |
| `src/app.module.ts` | Root module — imports all feature modules |
| `src/config/database.config.ts` | TypeORM connection config |
| `src/config/throttler.config.ts` | Rate limiting config |
| `src/WORK_PLAN.md` | Full implementation plan (13 phases) |
