This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
## OMA Platform – Developer Notes

### Week 1 (Setup)
- Created Next.js 15 project (`oma-platform`) with App Router.
- Installed TailwindCSS v4, PostCSS, Autoprefixer.
- Connected Supabase project (Auth + Postgres).
- Setup `.env.local` with:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Created tables:
  - **profiles**: `id (uuid, references auth.users.id), role (text)`
  - **patients**: `id (bigint, auto), name, age, gender, concerns` (more columns added in Week 2).
- Disabled RLS (Row Level Security) on `profiles` and `patients` for development.
- Turned off email confirmation in Supabase (Auth → Providers → Email).

### Week 2 (Day 1–4)
- **Auth flow working**:
  - `AuthForm` lets users sign up / log in and select role (`clinician` or `patient`).
  - Redirects after login:
    - Clinician → `/dashboard`
    - Patient → `/app/profile`
- **Clinician Dashboard**:
  - Fetches and displays patient list (basic table with loading/error/empty states).
- **Patient Profile**:
  - Form at `/app/profile` inserts into `patients` table.
- **Patient Codes**:
  - Added `patient_code text unique` to `patients` with Supabase trigger to auto-generate sequential codes (`OMA001`, `OMA002`…).
- **Patient Home**:
  - Created `/app/page.jsx`.
  - Displays “Welcome, [Name] 👋” and patient’s `patient_code`.
  - For now: shows the **latest patient row** (ignores auth link).
- **Known Issues / Deferred (Week 3)**:
  - Patients not yet linked to `auth.users.id` (currently bigint PK, not uuid).
  - RLS disabled; needs to be re-enabled with policies.
  - Tailwind warnings fixed with `@tailwindcss/postcss`.
  - Care plan column needs renaming (final OMA program names TBD).
  - After profile save, should redirect automatically to `/app`.

---

## Test Flow (End of Week 2, Day 4)
1. Sign up as patient → fill profile form → insert into `patients`.
2. Patient Home (`/app`) shows latest patient (dummy row works for now).
3. Clinician Dashboard (`/dashboard`) shows patients table.

### Week 2, Day 5
- Added Patient Home layout at `/app`.
- Patient data now displays in card format:
  - Name
  - Patient Code
  - Age
  - Gender
  - Concerns
- Connected to Supabase `patients` table (fetches latest row for now).
- Verified with dummy patient: shows "Welcome, Demo Patient 👋" and details.

---

## End of Week 2 Status

### ✅ What’s Working
- Supabase Auth working (signup + login).
- Profiles table stores role (patient / clinician).
- Patients table with `patient_code` auto-generation (OMA001, OMA002…).
- Patient Profile form saves data (name, age, gender, concerns).
- Patient Home (`/app`) shows "Welcome [Name]" + patient details.
- Clinician Dashboard shows patient list from Supabase.
- Tailwind styling active (basic layouts in place).
- Landing page created with OMA branding (title, tagline, login/signup buttons).

### ⚠️ Pending from Week 2
- Redirect after login/signup (currently stays on login page).
- Add New Patient form (needs testing + wiring to Supabase).
- Search filter in dashboard patient list.
- Sidebar navigation in dashboard.
- Tailwind custom theme colors (sage/cream palette).

---

## Week 3 Roadmap (Starting Point)
1. **Fix Auth Flow**
   - Ensure correct redirects by role (patient → /app, clinician → /dashboard).
   - Add loading spinner while login/signup is processing.

2. **Clinician Dashboard Enhancements**
   - Complete Add Patient form.
   - Implement search/filter.
   - Add sidebar navigation (All Patients, My Patients, Add Patient).
   - Show age/gender/concerns in dashboard table.

3. **Patient Flow**
   - Auto-redirect to `/app` after profile save.
   - Improve Patient Home layout with clean cards.
   - Optional: patient can edit profile later.

4. **Styling**
   - Apply OMA brand palette (sage/cream).
   - Add reusable components (Button, Card, Input).

---

## Known Issues
- Some patients still show `null` for patient_code (older test rows).
- Login/signup redirect not firing properly yet.
- Styling is basic — OMA brand colors to be applied in Week 3.
- Sidebar + navigation structure not yet implemented.

---

# 📖 Week 3 Checkpoint (Oct 4, 2025)

## ✅ Completed
- Supabase Auth working (login/signup).
- Profiles table with roles (`admin | clinician | patient`).
- Patients table created (linked via `user_id` + `clinician_id`).
- Logs table created (patients can add/view weight logs).
- Patient App (`/app`) working:
  - Add weight log
  - View logs list
  - Basic chart using Recharts
- Debug pages:
  - `/whoami` → shows current user + role
  - `/testdb` → checks Supabase connectivity

## ⏳ Still Pending (to finish Week 3)
- Role-based redirects in AuthProvider (currently disabled/buggy).
- Clinician Dashboard (`/dashboard`):
  - List assigned patients
  - Patient detail page (logs + profile)
- Patient App profile view/edit
- RLS policy tests:
  - Patients only see their own data
  - Clinicians see only their patients
  - Admin sees all
- Update README with final schema

## 🔑 Next Steps
1. Fix logout + role redirect in AuthProvider.
2. Test `/dashboard` with clinician account + assigned patients.
3. Verify RLS policies.
4. Wrap Week-3 with final README export.

---

# 📖 Week 3 Final Schema & RLS (Oct 5, 2025)

## ✅ Database Schema

### Patients Table
```sql
create table public.patients (
  id bigserial primary key,
  user_id uuid unique references auth.users(id) on delete set null,
  clinician_id uuid references auth.users(id) on delete set null,
  name text,
  age int,
  gender text check (gender in ('Male','Female','Other')),
  care_plan text,
  tier text not null default 'Standard',
  created_at timestamptz not null default now()
);

---

# 📖 Week 3 Wrap-Up (as of Oct 5, 2025)

## ✅ Completed
- Authentication (login/logout) working for:
  - `patient@test.com`
  - `clinician@test.com`
- Profiles table with roles (`patient | clinician | admin`)
- Patients table linked to `user_id` and `clinician_id`
- Logs table created + functional (patients can add/view weight logs)
- Patient app:
  - View profile
  - Add logs
  - Chart of logs
  - Logout
- Clinician dashboard:
  - See assigned patients
  - Click to view details
  - Logout
- Row Level Security (RLS):
  - Patients can only see/update their own profile and logs
  - Clinicians can only see their assigned patients + logs
  - Admins can see everything
- Temporary “open door” policies were removed and replaced with correct secure rules.

---

## ⏳ Leftovers (to be carried into Week 4)

- Add **profile editing** in patient app (update name/age/gender/tier).  
- Add **log charts** in clinician dashboard (view logs per patient).  
- Add **forgot password flow**.  
- Improve login/signup page with OMA theme (currently barebones).  
- Document **test queries for RLS** to quickly verify patient vs clinician data access.  
- Begin UI polish (buttons, spacing, branding with OMA theme).

---

## 🎯 Week 4 Preview

1. **UI Polish**
   - Theming for login/signup/dashboard
   - Add patient-friendly messages
2. **Profile Management**
   - Patient: edit profile
   - Clinician: update care plan
3. **Data Visualization**
   - Clinician dashboard: charts for each patient
4. **Auth Features**
   - Forgot password
   - Protect routes with middleware
5. **README Update**
   - Add test queries + screenshots of flows

---


---

## 🌿 WEEK 4 UPDATES — OMA TECH PLATFORM

### 🎯 Focus
- UI polish (sage + cream theme)
- Profile management for clients
- My Plan page for client app
- Clinician dashboard improvements
- PWA setup and email auth

### ✅ Highlights
- **PWA Manifest** added under `/public/manifest.json`
- **SMTP (Brevo)** configured and verified for email confirmation
- **Assigned Plans** table added (UUID/bigint fix applied)
- **Gender Constraint** updated → case-insensitive check
- **My Plan** page tested and shows assigned JSON or fallback message
- **Dashboard Sidebar** + navigation completed
- **RLS Policies** verified for clinicians ↔ clients
- **Tailwind Cleanup** for minimal CRM-style look

### 🧾 Test Queries
```sql
-- Verify clinician visibility
select * from patients where clinician_id = auth.uid();

-- Verify plan visibility for client
select * from assigned_plans
where client_id in (select id from patients where user_id = auth.uid());
```

### 🪶 System State
| Layer | Status |
|-------|--------|
| Auth | ✅ Email/password via Brevo SMTP |
| PWA | ✅ Working manifest |
| Dashboard | ✅ Loads — timing fix pending |
| DB | ✅ UUID/bigint and gender constraints aligned |
| My Plan | ✅ Functional |
| Templates | ✅ Placeholder created |

### 🌱 Next Steps (Week 5+)
- Fix dashboard fetch timing (wait for user.id)
- Add “Assign Plan” button
- Create client detail tabs (Profile | Logs | Plan)
- Add route protection middleware
- Rename “Patients” → “Clients” after MVP

---

## 🧭 OMA Tech Build — Week 5 + Week 6 Summary

### **Week 5 — Stability, Routing & Core Dashboard Verification**
**Objectives**
- Strengthen the foundation before expanding to multi-role logic.  
- Verify end-to-end data flow between Supabase ↔ Next.js dashboards.  
- Resolve build & runtime errors; validate route structure.

**Key Implementations**
- ✅ Fixed `Sidebar.js` and build syntax errors for `/dashboard` and `/app/my-plan`.  
- ✅ Verified environment consistency: `.env.local`, Supabase project URL + API keys.  
- ✅ Completed route testing for clinician/patient dashboards.  
- ✅ Added visual polish to login & navigation layout.  
- ✅ Updated project README and branch hygiene before migration work.

**Outcome**
> System reached production-ready stability.  
> Ready for terminology & architecture transition in Week 6.

---

### **Week 6 — Practitioner ↔ Member Architecture Migration**
**Objective**
Transform OMA from medical language to a scalable, wellness-centric architecture using:
with practitioner sub-roles: **Nutritionist · Healer · Coach · Therapist · Admin**

**Key Database Work (Supabase / Postgres)**
- ✅ Replaced legacy `clinicians / patients` schema with `practitioners / members`.  
- ✅ Introduced `programs`, `sessions`, `entries`, `insights`, `diet_templates`, and `program_links`.  
- ✅ Migrated all primary and foreign keys from **BIGINT → UUID** for scalable, secure identity.  
- ✅ Re-implemented Row Level Security (RLS):  
  - `member_can_view_self`  
  - `practitioner_can_view_self`  
  - `admin_can_view_all`  
- ✅ Cleaned all Curelink references; aligned legal copy to wellness terminology.  
- ✅ Added reusable `<Disclaimer />` component in both practitioner & member dashboards.  

**Key Frontend Updates**
- `/dashboard` → `/practitioner`  
- `/app/my-plan` → `/member`  
- Dynamic role rendering via `role_type` (nutritionist / healer / coach / therapist / admin).  
- Maintained OMA’s sage-cream minimalist aesthetic.

**Final Database State**
| Table | Core Purpose |
|--------|---------------|
| members | Unified user table for all members |
| practitioners | Umbrella for all practitioner roles |
| programs | Services (meal plans · rituals · courses · challenges) |
| sessions | Onboarding / follow-ups / cohorts |
| entries | Member daily logs & reflections |
| insights | Practitioner feedback |
| diet_templates | Admin & practitioner editable blueprints |
| program_links | Member ↔ program mapping |
| logs | Internal audit & activity history |

**Outcome**
> ✅ Full UUID alignment, clean RLS, and legal wellness architecture achieved.  
> Ready to proceed to Week 7 — *Frontend Aesthetic Integration & Practitioner Dashboard Polish.*

---

## 🌱 Next → Week 7 Goals

**Theme:** _“Frontend Harmony and Experience Layer”_

**Planned Focus**
- Integrate aesthetic upgrades for Practitioner & Member dashboards.  
- Add role-based navigation and profile switch logic.  
- Begin modular UI setup for “Programs”, “Diet Templates”, and “Insights”.  
- Ensure visual consistency (OMA Sage/Cream + Gold Accent).  
- Add “tip of the day” placeholder component for mindfulness / wellness nudge.  

---
## 🗓 Week 7 — Routing Cleanup & CRUD Base (Completed)

### 🎯 Objective
Refactor all practitioner routes under `/practitioner/dashboard/*`, establish clean navigation, integrate Supabase CRUD for Templates and Programs, and ensure stable authentication flow.

### ✅ Key Deliverables
- Unified routing under `/practitioner/dashboard/*`
- Subpages: `/members`, `/programs`, `/templates` (+ `/new`)
- Supabase Auth + session persistence
- `AuthGuard` + `AuthProvider` working
- Logout button confirmation
- OMA theme (sage / cream / gold)
- CRUD: Template fetch + insert
- Repo hygiene + branch `week7-routing-cleanup`

### 🧠 How to Test
1. `npm run dev`
2. Visit `http://localhost:3000/login`
3. Login → Dashboard loads  
4. Navigate to members, programs, templates  
5. Create Template → Success alert  
6. Logout → Back to login

### 🧩 Next Steps → Week 8
- Add persistent sidebar + header layout  
- Role-based redirects via middleware  
- Fix Supabase column names  
- Add toast + optimistic UI  
- Strengthen 404 guards  

> 💬 Routing is stable, auth secure, theme consistent, and CRUD foundation laid.  
> Ready for Week 8 – Navigation & UX Polish.

cat << 'EOF' >> README.md

---

## 🩶 Week 7 — Routing Cleanup & Program Flow Completion

### 🎯 Overview
Week 7 focused on stabilizing OMA’s backend logic and routing architecture, finalizing the secure baseline for all future feature layers.

### ✅ Key Deliverables
- **Role Logic:** Practitioner & Member role setup with AuthGuard and middleware redirects  
- **Authentication:** Stable practitioner signup/login connected to Supabase `auth.users`  
- **Schema Alignment:**  
  - practitioners, members, programs, member_program_links, logs  
  - Fixed column inconsistencies and trigger dependencies  
- **RPC Functions:**  
  - `create_program` → Creates program + logs action  
  - `create_demo_member` → Adds demo member + logs creation  
  - `link_member_to_program` → Safely links member to practitioner’s program  
- **RLS Security:** Row-level policies verified for all key tables  
- **Program Flow:** Fully functional program creation, assignment, and logging  
- **GitHub Sync:** Repository connected successfully at  
  [https://github.com/garidhingra/oma](https://github.com/garidhingra/oma)

### 🪄 Developer Notes
- All functions tested via authenticated Supabase client context (Next.js App Router)  
- Supabase SQL triggers and RLS policies verified manually through SQL Editor  
- Resolved: foreign-key, trigger, and `action` column issues from earlier weeks  

### 🧭 Next Up — Week 8
> Practitioner → Member Linking & Member Plan View  
> Build UI for linking members to programs and create a member dashboard plan summary.

---
EOF

---

## Week 8 — Practitioner ↔ Member Linking & Corporate Mode
# Week 8 — Practitioner ↔ Member Linking & Corporate Mode (Tech Backup)

Branch
-------
git checkout -b week8-member-linking

Highlights (what we added)
--------------------------
- `user_signups` mirror table + `handle_user_signup()` function + trigger
- `public.user_profiles` table, RLS policies, and import of existing `auth.users`
- Trigger `handle_new_user()` attached to `auth.users` (auto-create profiles)
- `public.user_profiles` email sync: `sync_user_email()` + trigger `on_auth_user_email_update`
- Organization & program linkage automation created via `handle_user_signup()`:
  - creates `public.members` entry
  - inserts into `public.organization_members`
  - inserts into `public.program_members`
- `organization_members` updated with `joined_at` timestamp
- RLS enabled on `public.user_profiles` with `user_profiles_select_own`, `insert_own`, `update_own`
- Debug fixes for PL/pgSQL functions (avoid PL/pgSQL variable vs column ambiguity)
- Created safe, idempotent SQL snippets for deployment

Schema (new/important)
----------------------
- `program_links` — links programs ↔ members (id, program_id, member_id, assigned_by, assigned_at, status)
- `organizations` — (id, name, contact_email, created_at)
- `organization_members` — (org_id, client_id, role, joined_at)
- `user_signups` — mirror for auth.users (auth_user_id, email, role, full_name, created_at)
- `user_profiles` — public profile table (id → auth.users.id, username, full_name, email, avatar_url, metadata, created_at, updated_at)

RPC / Functions
---------------
- `public.handle_user_signup()` — handles insertion into members/orgs/programs on `user_signups`.
- `public.handle_new_user()` — auto-create `user_profiles` when new `auth.users` row is created.
- `public.sync_user_email()` — sync `auth.users.email` -> `public.user_profiles`.

Front-end / Back-end integration
--------------------------------
- Front-end uses `supabase-js` (browser anon key) and server-side uses `service_role` only from secure server code (never exposed on client).
- Mirror insertion: after signUp(), insert one row into `public.user_signups` to trigger server-side automation.

Test checklist
--------------
1. Add user via Supabase Auth → profile row appears in `public.user_profiles`.
2. Update email in `auth.users` → email syncs to `public.user_profiles`.
3. Create user_signups entry (manual or app) → `members`, `organization_members`, and `program_members` entries created.
4. Confirm RLS: authenticated user sees only own profile via client.
5. Confirm triggers are enabled and `pg_trigger` shows `tgenabled = O` for them.

Git commit
----------
git add .
git commit -m "Week 8: Practitioner ↔ Member Linking + Corporate Mode Setup"
git push -u origin week8-member-linking


## ✅ Week 8 — Practitioner–Member Linking & Email Setup Progress

### What Worked
- Supabase auth + frontend login working
- SMTP configured with Brevo (domain authenticated, DNS may take 2–48 hrs)
- Members dashboard page added
- Supabase server + browser client setup (`lib/supabaseServer.js` + `lib/supabaseClient.js`)
- Role mapping logic clarified (frontend: `practitioner/member`, backend: `clinician/member/admin` for now)
- RPC `link_member_to_program` aligned to `program_members` table fields

### Why Members Not Showing Yet
- Old `members` seed rows were manual and not linked to `auth.users`
- New signups didn’t appear earlier due to email confirmation issue (SMTP propagation)
- Resolution: wait for DNS → then real user flow will populate members

### Temporary Dev Guidance
To test members list right now, insert a new real linked row manually:

\`\`\`sql
INSERT INTO public.members (id, user_id, name)
VALUES (gen_random_uuid(), '<AUTH_USER_ID_HERE>', 'Test Member');
\`\`\`

Or disable \"Require Email Confirmation\" in Supabase temporarily, then re-enable after SMTP fully passes.

### Next Steps
- Member detail page UI
- Assign Program modal → calls RPC
- Auto-create member profile trigger after signup
- Enable organization/admin view scaling
- Final role rename after Week 10 migration

🌿 *OMA platform — Week 8 foundation stable, email infra activated, user linking pipeline set.*

