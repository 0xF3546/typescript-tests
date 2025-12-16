# NestJS Backend Projekt

Ein vollständiges NestJS TypeScript Backend mit Tests.

## Installation

```bash
npm install
```

## Anwendung starten

```bash
# Entwicklungsmodus
npm run start:dev

# Produktionsmodus
npm run build
npm run start:prod
```

## Tests

```bash
# Unit Tests
npm run test

# E2E Tests
npm run test:e2e

# Test Coverage
npm run test:cov

# Tests im Watch-Modus
npm run test:watch
```

## Verfügbare Endpoints

- `GET /` - Health Check
- `GET /users` - Liste aller Benutzer
- `GET /users/:id` - Einzelner Benutzer
- `POST /users` - Neuen Benutzer erstellen
- `PUT /users/:id` - Benutzer aktualisieren
- `DELETE /users/:id` - Benutzer löschen

## Projektstruktur

```
src/
├── main.ts                 # Einstiegspunkt der Anwendung
├── app.module.ts           # Root-Modul
├── app.controller.ts       # Root-Controller
├── app.service.ts          # Root-Service
└── users/                  # Users-Modul
    ├── users.module.ts
    ├── users.controller.ts
    ├── users.service.ts
    ├── dto/
    │   ├── create-user.dto.ts
    │   └── update-user.dto.ts
    └── entities/
        └── user.entity.ts
test/
└── app.e2e-spec.ts        # E2E Tests
```
