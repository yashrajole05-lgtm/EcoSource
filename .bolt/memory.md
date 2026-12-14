# Project memory

## Product intent & audience

- EcoSource: B2B marketplace for biomass/biofuel materials (briquettes, pellets, etc.) connecting buyers, suppliers, logistics partners, plus biogas installation services.
- Master prompt describes a large multi-phase platform: RFQ/quotation/negotiation workflows, orders/payments, logistics portal with tracking and proof of delivery, EcoBot AI chatbot with lead capture, biogas services portal, admin management. Full roadmap not yet built — current codebase is a demo-mode app (~40+ pages) with three roles: buyer, supplier, admin.
- Agreed priority order for remaining work: (1) real database + working accounts, (2) logistics portal, (3) EcoBot chatbot with lead capture, (4) public site/marketplace visual polish.

## Brand personality & voice

- EcoSource brand identity must be maintained (explicit rule).
- Tone: premium, modern, trustworthy — not boring corporate, not overdecorated/flashy. Aim for "real B2B tech product" maturity.

## Visual design & UX direction

- Vite + React + Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` — not restated further here).
- Enterprise dashboards should use consistent sidebar navigation, breadcrumbs, notification center, profile dropdown, global search where appropriate.
- UX patterns required across dashboards: empty states with CTAs, confirmation dialogs, success/error feedback, form validation, responsive tables, pagination, loading states, mobile-friendly navigation. All dashboards must work on desktop, tablet, mobile.
- Visual polish (animations, imagery) is planned for the public site/marketplace in a later phase.

## Decisions, constraints & rationale

- Fixed this session: buyer dashboard crash — dev server returned HTML (200) for unknown `/api/*` paths, so data functions received non-array responses and broke. All data functions now validate response shape and fall back to demo data; login no longer logs 404 noise when falling back to demo accounts. Build and typecheck pass.
- Demo accounts exist for the three roles (buyer: elena@meridian-mfg.de, supplier: mikael@nordicbiomass.se, admin: admin@ecosource.io); app runs in demo mode without a real backend.
- Constraint: never leave features half-built; prefer shipping working software incrementally over implementing all 15 master-prompt sections at once.
- Do not delete working functionality, break auth, or replace the site with a static mockup; no fake dashboard statistics or hardcoded product data once real DB integration lands.
- Sensitive data rule: never collect payment credentials via the chatbot; no API keys in frontend code (env-based integration layers for OTP/AI/maps/payments).
- Planned backend: MySQL via Node.js/Express with role-based access control; business data private per user/role.

## Open questions & assumptions

- Which roadmap piece to start next (recommended: real database + working accounts) — awaiting user direction.
- Assumption: Supabase was mentioned as a possible DB; master prompt says existing stack is Node/Express + MySQL — confirm target when starting phase 1.
- Master prompt requires preservation of "existing working functionality" — audit found mostly demo-mode code; extent of true backend still to be verified when DB work begins.