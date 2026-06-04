# Stripe Payment Integration Plan

This document outlines the step-by-step implementation plan for integrating Stripe Checkout into the **The Architect Fitness Studio** web application. 

Instead of Stripe Elements, we will use **Stripe Checkout (redirect-based)**, which simplifies compliance and offloads payment collection security to Stripe. Since the codebase is a **Vite + React SPA (Single Page Application)** deployed on Vercel, we will build a custom lightweight client-side router (listening to `popstate` and `pathname`), configure Vercel path rewrites, and use a Vercel serverless function (`/api/checkout`) to communicate with the Stripe SDK on the backend.

---

## 1. Overview & Flow

The integration will support three tiers:
1. **Hypertrophy Blueprint** — $199
2. **12-Week Transformation** — $499 (Most Popular)
3. **Executive Longevity** — $999

### The User Flow
```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Client as Vite SPA (React)
    participant API as Vercel Serverless API (/api/checkout)
    participant Stripe as Stripe Checkout
    participant n8n as n8n Webhook (External)

    User->>Client: Clicks "Select Plan" or "Get Your Program"
    Client->>Client: Navigate to /apply (update SPA state & history.pushState)
    User->>Client: Fills out Form & clicks "Proceed to Payment"
    Client->>API: POST /api/checkout (payload: email, firstName, lastName, phone, fitnessGoals, plan)
    Note over API: Verifies Same-Origin & Validates Body<br/>Maps Plan to Price ID
    API->>Stripe: stripe.checkout.sessions.create()
    Stripe-->>API: returns checkout session URL
    API-->>Client: returns { url: session.url }
    Client->>Stripe: Redirects browser (window.location.href = url)
    User->>Stripe: Completes payment securely
    Stripe->>n8n: Webhook event: checkout.session.completed (with client details in metadata)
    Stripe->>Client: Redirect to /apply/success?session_id=...
    Client->>Client: Displays Success Page (thank you message)
```

---

## 2. Where to Get What in Stripe

### 1. Create a Stripe Account and Get API Keys
- Go to [Stripe Dashboard](https://dashboard.stripe.com).
- Sign up or log in.
- **Test vs Live**: Toggle **Test mode** in the top-right of the dashboard while building. Switch to **Live mode** when deploying for actual production.
- Under **Developers → API keys**, retrieve:
  - `Publishable key` (starts with `pk_test_` or `pk_live_`): Publicly safe, but optional for this redirect-based workflow.
  - `Secret key` (starts with `sk_test_` or `sk_live_`): **Private**. Only used in our Vercel serverless functions. Never expose or commit this.

### 2. Create the Products and Prices
In the Stripe Dashboard:
1. Go to **Product catalog → Add product**.
2. Create three products matching the tiers:
   - **Hypertrophy Blueprint**
     - Pricing: One-time, **$199.00**
   - **12-Week Transformation**
     - Pricing: One-time, **$499.00**
   - **Executive Longevity**
     - Pricing: One-time, **$999.00**
3. Save each product.
4. Copy the **Price ID** (starts with `price_...`) for each product from the pricing section of their respective product details pages. We will map these Price IDs to environment variables.

### 3. Webhook Endpoint (for n8n)
- Stripe events should be forwarded directly to your **n8n** webhook URL.
- In Stripe Dashboard, go to **Developers → Webhooks → Add endpoint**.
- Set the **Endpoint URL** to your n8n instance's webhook endpoint (e.g., `https://your-n8n-instance.com/webhook/...`). Do **not** point it to a Next.js/Vite URL.
- Listen to at least the `checkout.session.completed` event.
- Copy the **Signing secret** (starts with `whsec_...`) and configure it in your n8n workflow for signature verification. No webhook signing secret is needed in our Vite/React app repository.

---

## 3. Environment Variables

Create a local `.env` or `.env.local` (added to `.gitignore`) for local development, and configure them on the Vercel dashboard:

| Variable Name | Source | Scope | Purpose |
|---|---|---|---|
| `STRIPE_SECRET_KEY` | Stripe Developers → API Keys | Serverless API | Used to authenticate server-side requests to Stripe. |
| `STRIPE_PRICE_ID_HYPERTROPHY` | Stripe Product → Price ID ($199) | Serverless API | Price ID for the Hypertrophy Blueprint plan. |
| `STRIPE_PRICE_ID_TRANSFORMATION`| Stripe Product → Price ID ($499) | Serverless API | Price ID for the 12-Week Transformation plan (Default). |
| `STRIPE_PRICE_ID_LONGEVITY` | Stripe Product → Price ID ($999) | Serverless API | Price ID for the Executive Longevity plan. |

---

## 4. Phase-by-Phase Code Changes

### Phase 1: Routing & Vercel Configuration [NEW / MODIFY]

Because this is a Single Page Application (SPA), navigating to path URLs like `/apply` or `/apply/success` directly or via a browser refresh will cause Vercel to return a `404 Not Found` unless configured otherwise.

#### [NEW] `vercel.json`
Create a `vercel.json` file in the root directory to handle URL rewriting so all pages route to `/index.html` where our React client takes over, while preserving `/api/*` routes.
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/$1" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

#### [MODIFY] `src/App.tsx`
Update routing logic to read `window.location.pathname` on mount and listen to `popstate` events to load the correct page state.
1. Extend `page` state to support `'home' | 'contact' | 'apply' | 'success' | 'cancel'`.
2. Add a `navigateSPA` function that calls `window.history.pushState` and updates state.
3. Use a `useEffect` on mount to parse URLs:
   - `/` → `'home'`
   - `/contact` → `'contact'`
   - `/apply` → `'apply'`
   - `/apply/success` or `/success` → `'success'`
   - `/apply/cancel` or `/cancel` → `'cancel'`

---

### Phase 2: JoinModal & CTAs Behavior [MODIFY]

Update the primary modal and other CTA triggers to route to the `/apply` page rather than opening forms inline.

#### [MODIFY] `src/components/ui/Modal.tsx` (JoinModal)
- Remove the inline enrollment form submission and details from `Modal.tsx`.
- Modify the "Choose" buttons for each program: instead of calling `setShowForm(true)`, they will navigate to `/apply` with the selected plan.
- Update CTA triggers to:
  ```typescript
  navigateSPA(`/apply?plan=${encodeURIComponent(tier.name)}`);
  onClose();
  ```

#### [MODIFY] `src/components/sections/Programs.tsx`
- Clicking "Select Plan" will navigate directly to `/apply` with the selected plan as a query parameter.
  ```typescript
  onClick={() => navigateSPA(`/apply?plan=${encodeURIComponent(tier.name)}`)}
  ```

---

### Phase 3: `/apply` Page and Form [NEW]

Create a dedicated landing page for user applications.

#### [NEW] `src/components/pages/Apply.tsx`
- Create a beautiful full-width layout matching the theme (Zinc-950 dark mode, electric lime highlights, Geist typography).
- Re-use components like `GlassCard`, `Badge`, and `Button`.
- Parse the selected plan from URL search parameters (e.g., `?plan=...`) and default to the "12-Week Transformation" plan if none is selected.
- Provide a summary column showing selected plan features, cost subtotal, and guarantee policy.
- Provide a form for user inputs:
  - **First Name** (required)
  - **Last Name** (required)
  - **Email** (required)
  - **Phone** (required)
  - **Fitness Goals** (textarea, optional)
- Add client-side validation.
- Implement submission logic:
  - Set loading state.
  - POST JSON payload to `/api/checkout`.
  - On success, redirect the browser to the Stripe Checkout session URL returned by the API (`window.location.href = data.url`).
  - Show user-friendly error banners if the API call fails.

---

### Phase 4: Backend API Route [NEW]

Build the Vercel serverless function endpoint to handle Stripe interactions.

#### [NEW] `api/checkout.ts`
- Extract payload from the request body: `firstName`, `lastName`, `email`, `phone`, `fitnessGoals`, `plan`.
- Validate fields: Ensure email, firstName, lastName, and phone are valid.
- Map the `plan` parameter to its respective Price ID from environment variables:
  - `"Hypertrophy Blueprint"` → `process.env.STRIPE_PRICE_ID_HYPERTROPHY`
  - `"Executive Longevity"` → `process.env.STRIPE_PRICE_ID_LONGEVITY`
  - Default / `"12-Week Transformation"` → `process.env.STRIPE_PRICE_ID_TRANSFORMATION` (fallback to `STRIPE_PRICE_ID` if that's set).
- Perform security check: Validate `req.headers.referer` or `req.headers.origin` to restrict requests to the same origin.
- Initialize Stripe:
  ```typescript
  import Stripe from 'stripe';
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2023-10-16', // or latest
  });
  ```
- Create the Stripe Checkout Session:
  ```typescript
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    customer_email: email,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    metadata: {
      firstName,
      lastName,
      email,
      phone,
      fitnessGoals,
      planName: plan,
    },
    success_url: `${origin}/apply/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/apply/cancel`,
  });
  ```
- Response: Return `{ url: session.url }` with status `200`.

---

### Phase 5: Success and Cancel Pages [NEW]

Create the redirect destinations for Stripe callbacks.

#### [NEW] `src/components/pages/Success.tsx`
- A premium thank-you page.
- Show an animated success check icon (Electric lime).
- Display receipt/confirmation text: *"Your application has been received and processed. Please check your inbox for an confirmation email with receipt and details on next steps."*
- Show a CTA button to return back home.

#### [NEW] `src/components/pages/Cancel.tsx`
- Standard cancellation view.
- Show an alert banner or details: *"Payment was cancelled. You haven't been charged."*
- Provide buttons to:
  - "Try Again" (returns back to the `/apply` page with form state preserved, or a clean reset).
  - "Return to Home Page".

---

## 5. Verification Plan

### Local Testing Setup
To test Vercel serverless functions locally alongside the Vite frontend:
1. Ensure the **Vercel CLI** is installed (`npm install -g vercel`).
2. Run `vercel dev` in the root of the project directory.
3. Vercel CLI will launch a local development server (usually at `http://localhost:3000`) that runs the Vite frontend and hosts the serverless functions under `http://localhost:3000/api/*`.
4. Copy the test API keys into `.env.local` inside the root directory.

### Manual Verification Scenarios
Verify that the integration functions end-to-end under these scenarios:

| Step | Action | Expected Behavior |
|---|---|---|
| 1 | Navigate to Homepage, click "Select Plan" on "Executive Longevity" ($999). | SPA updates URL to `/apply?plan=Executive%20Longevity` and loads the Apply page with Executive Longevity selected. |
| 2 | Try submitting the form on `/apply` with invalid or missing fields. | Client-side validation blocks submission and displays errors. |
| 3 | Fill in valid details (Test Name, test@example.com) and click "Proceed to Payment". | Form enters loading state, sends POST request to `/api/checkout`, and redirects browser to Stripe-hosted payment page. |
| 4 | On Stripe page, verify the Product Name ("Executive Longevity") and Price ("$999.00") are correct. | Displays match the expected product details. |
| 5 | Complete payment using Stripe test card (`4242 4242 4242 4242`, any exp/cvc). | Stripe redirects back to `/apply/success?session_id=cs_test_...`. |
| 6 | Verify `/apply/success` page loads with proper success feedback. | The page mounts and shows receipt/welcome copy. |
| 7 | On Stripe checkout page, click the "Back" button to cancel. | Stripe redirects back to `/apply/cancel`. Cancel page mounts and shows cancellation feedback with an option to return to form. |
