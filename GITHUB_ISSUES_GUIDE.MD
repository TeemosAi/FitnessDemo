# GitHub Issues Guide — Stripe Payment Integration

This guide provides a structured blueprint for breaking down the [Stripe Payment Integration Plan](file:///Users/ricebowl/AI%20Websites%20%28GitHub%29/FitnessDemo/IMPLEMENTATION_PLAN_STRIPE.MD) into trackable, actionable **GitHub Issues**. 

Dividing the plan into granular issues ensures seamless project tracking, precise code reviews, and modular, pull-request-friendly updates.

---

## Issue Labeling Strategy

To keep the repository organized, we recommend applying the following labels to the issues:
- `feature/stripe`: Core Stripe implementation tasks.
- `security`: Tasks handling secrets, token verification, or origin validation.
- `infra`: Routing, Vercel configuration, or rewrites.
- `qa`: Verification, local sandboxing, and manual/automated testing.

---

## Proposed GitHub Issues

### Issue 1: SPA Routing & Vercel Configuration Setup
* **Title:** `infra(stripe): Setup SPA routing hooks and Vercel path rewrites`
* **Label:** `infra`, `feature/stripe`
* **Assignee:** Lead Frontend Engineer
* **Description:**
  We need to set up the routing foundation to support clean URL paths (`/apply`, `/apply/success`, `/apply/cancel`) in our client-side Vite React application when deployed to Vercel.
* **Tasks:**
  - [ ] Create `vercel.json` in the project root with URL rewrites directing client paths to `index.html` while preserving `/api/*` routes.
  - [ ] Update `src/App.tsx` state to support new pages (`'home' | 'contact' | 'apply' | 'success' | 'cancel'`).
  - [ ] Implement SPA routing hooks inside `src/App.tsx` using `window.location.pathname` and `popstate` event listeners.
  - [ ] Create a `navigateSPA(path: string)` helper in `src/App.tsx` utilizing `history.pushState` for smooth transitions.
* **Acceptance Criteria:**
  - Direct access to URLs like `/apply` doesn't cause a Vercel 404.
  - Browser back/forward buttons update the React state correctly.
  - No external routing libraries are introduced, keeping the bundle size minimal.

---

### Issue 2: Overhaul Home Page CTAs & Program Selector Modal
* **Title:** `feature(stripe): Redirect home page program select triggers to /apply`
* **Label:** `feature/stripe`
* **Assignee:** UI/UX Engineer
* **Description:**
  Refactor the current CTAs and the blueprint selector modal (`Modal.tsx`) to redirect the user to a dedicated `/apply` page rather than opening forms inline.
* **Tasks:**
  - [ ] Remove the inline enrollment form submission and receipt details inside `src/components/ui/Modal.tsx`.
  - [ ] Update "Choose" buttons in `Modal.tsx` to close the modal and call `navigateSPA('/apply?plan=<planName>')`.
  - [ ] Refactor "Select Plan" buttons in `src/components/sections/Programs.tsx` to route directly to `/apply?plan=<planName>`.
* **Acceptance Criteria:**
  - Clicking "Get Your Program" or "Select Plan" on any page navigates the browser to `/apply?plan=Plan%20Name`.
  - Selection modals close automatically upon navigation.

---

### Issue 3: Create Dedicated `/apply` Application Page
* **Title:** `feature(stripe): Build dedicated /apply page with form and plan details`
* **Label:** `feature/stripe`
* **Assignee:** UI/UX Engineer
* **Description:**
  Create a premium, responsive landing page for the `/apply` route. This page will host the enrollment form and present a summary of the selected plan.
* **Tasks:**
  - [ ] Create `src/components/pages/Apply.tsx` with a dual-column layout (Left: Form, Right: Selected Plan details).
  - [ ] Parse the URL search parameters to pre-fill the selected program card, defaulting to the "12-Week Transformation" if empty.
  - [ ] Implement application inputs: First Name, Last Name, Email, Phone, and Goals (matching current styling guidelines).
  - [ ] Integrate input validation and show errors.
  - [ ] Implement client-side submission logic: show a loading spinner, POST payload to `/api/checkout`, and redirect the user using the returned session URL (`window.location.href = data.url`).
* **Acceptance Criteria:**
  - The design is fully responsive and adheres to the dark theme guidelines (Zinc-950, Electric Lime highlights).
  - Validations block invalid submissions.
  - The submit action shows an active loading state.

---

### Issue 4: Implement `/api/checkout` Serverless Endpoint
* **Title:** `api(stripe): Create Vercel Serverless Function to initialize Stripe Checkout Session`
* **Label:** `feature/stripe`, `security`
* **Assignee:** Backend Engineer
* **Description:**
  Create a secure serverless API function that validates checkout requests and creates Stripe Checkout sessions.
* **Tasks:**
  - [ ] Create `api/checkout.ts` to host the POST serverless function.
  - [ ] Restrict requests to POST method and validate inputs (name, email, phone, plan).
  - [ ] Verify Same-Origin requests using `req.headers.referer` / `req.headers.origin` check.
  - [ ] Map client plan names to corresponding Stripe Price IDs configured in environment variables.
  - [ ] Call `stripe.checkout.sessions.create()` with customer email, price ID, and success/cancel callback URLs.
  - [ ] Append user details (name, email, phone, plan, goals) to the Stripe Session `metadata` for external webhook systems.
* **Acceptance Criteria:**
  - Only POST requests are processed.
  - API returns `{ url: 'https://checkout.stripe.com/...' }` on success.
  - Secrets (`STRIPE_SECRET_KEY`) are kept fully server-side and never exposed.

---

### Issue 5: Create Success and Cancel Feedback Pages
* **Title:** `feature(stripe): Create /success and /cancel landing views`
* **Label:** `feature/stripe`
* **Assignee:** UI/UX Engineer
* **Description:**
  Build clean callback destinations to handle redirects from Stripe Checkout.
* **Tasks:**
  - [ ] Create `src/components/pages/Success.tsx` showing a thank-you message and receipt details using an Electric Lime checkmark icon.
  - [ ] Create `src/components/pages/Cancel.tsx` showing clear cancellation feedback: *"Payment was cancelled. You haven't been charged."*
  - [ ] Add navigation buttons on both pages to return back to the application form or home page.
  - [ ] Integrate both pages conditionally in `App.tsx` routing.
* **Acceptance Criteria:**
  - Success screen displays an animated thank-you message.
  - Cancel page lets the user retry the application without losing state or return home.

---

### Issue 6: Stripe Dashboard & Webhook Setup
* **Title:** `infra(stripe): Configure products in Stripe Dashboard and connect n8n webhook`
* **Label:** `infra`, `qa`
* **Assignee:** Devops / Integration Specialist
* **Description:**
  Setup the external Stripe environment, product catalogs, and configure webhook delivery.
* **Tasks:**
  - [ ] Configure three products in Stripe Test Mode dashboard matching the studio tiers ($199, $499, $999).
  - [ ] Set up a Webhook endpoint pointing to your n8n webhook URL.
  - [ ] Subscribe the webhook to the `checkout.session.completed` event.
  - [ ] Capture the signing secret (`whsec_...`) and load it in n8n for signature validation.
* **Acceptance Criteria:**
  - Stripe dashboard displays the 3 products correctly.
  - Webhook test deliveries succeed.

---

### Issue 7: End-to-End Verification & Local QA Pass
* **Title:** `qa(stripe): Validate checkout, redirection, callback, and webhook flows`
* **Label:** `qa`
* **Assignee:** QA Engineer / Developer
* **Description:**
  Perform full end-to-end sandbox testing of the payment pipeline.
* **Tasks:**
  - [ ] Setup local `.env.local` variables (`STRIPE_SECRET_KEY`, and Price IDs).
  - [ ] Run `vercel dev` locally to test both the Vite frontend and Vercel serverless API in a single local runtime.
  - [ ] Perform transaction tests using Stripe test card (`4242 4242 4242 4242`).
  - [ ] Validate checkout properties (price matching selected plan, user email populated in checkout page).
  - [ ] Verify success redirects load the success page, and cancellations load the cancel page.
  - [ ] Verify webhook receipt in n8n containing metadata matching user application fields.
* **Acceptance Criteria:**
  - Zero errors in logs or console.
  - Full client-to-stripe-to-webhook loop successfully logs transactions.
