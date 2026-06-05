# The Architect Fitness Studio — Branding Styles Guide

This document defines the branding guidelines, design tokens, typography, colors, and component styles for **The Architect Fitness Studio** web application, landing pages, and email communications.

---

## 1. Core Color Palette

Our brand is built on a high-contrast, premium, dark-mode-first aesthetic with neon highlights.

| Token | Role | HEX Code | CSS / Tailwind | Sample |
| :--- | :--- | :--- | :--- | :--- |
| **Accent / Neon Lime** | Primary CTA, Highlights, Badges | `#CCFF00` | `bg-accent` / `text-accent` | Electric Lime |
| **Accent Hover** | Hover states for CTAs | `#b8e600` | `hover:bg-accent-hover` | Slightly Darker Lime |
| **Base Dark (Background)** | Main page background | `#09090b` | `bg-zinc-950` | Rich Zinc Dark |
| **Surface Dark (Cards/Modals)** | Glass cards and panels | `#18181b` (with opacity) | `bg-zinc-900/60` | Dark Zinc Muted |
| **Border Dark** | Muted lines and boundaries | `#27272a` (with opacity) | `border-white/[0.08]` | Subtle Border |
| **Text Primary** | Headers, important information | `#fafafa` | `text-zinc-50` | Pure White / Ice |
| **Text Secondary** | Subtitles, labels, descriptions | `#a1a1aa` | `text-zinc-400` | Cool Gray |
| **Text Muted** | Disclaimers, minor footnotes | `#71717a` | `text-zinc-500` | Dark Muted Gray |

---

## 2. Typography

We use modern, clean, high-performance typography.

* **Primary Font:** **Geist** (Google Fonts / Vercel sans-serif)
* **Font Import:** 
  ```css
  @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap');
  ```
* **Font Weights:**
  * **Black / Heavy (800 / 900):** Used for main hero headers, section titles, and action CTA labels (always uppercase).
  * **Bold (700):** Used for subheadings and card titles.
  * **Medium / Regular (400 / 500):** Used for body copy, paragraphs, and lists.

---

## 3. UI Component Styles

### 1. Glassmorphism Cards (`GlassCard`)
Designed with backdrop filters to feel premium, layered, and high-tech:
* **Standard Card:**
  * Background: `bg-zinc-900/60` (60% opacity)
  * Border: `border border-white/[0.08]`
  * Filter: `backdrop-blur-xl`
  * Hover: Y-axis offset `y: -4px` with transition `ease-out`, background transitions to `bg-zinc-900/80` and border to `border-zinc-700/50`.
* **Featured / Active Card:**
  * Background: `bg-zinc-900/70`
  * Border: `border border-accent/30`
  * Shadow: Custom lime green drop-shadow glow `shadow-accent-glow` (`0 0 40px rgba(204, 255, 0, 0.1)`).

### 2. Primary Buttons (`Button`)
* **Primary (Accent style):**
  * Base: Bold, uppercase letters with a wide letter spacing (`tracking-wider`).
  * Background: `bg-accent` (`#CCFF00`) with text `text-zinc-950`.
  * Shadow: Glow drop-shadow `drop-shadow-glow` (`0 0 20px rgba(204, 255, 0, 0.35)`).
  * Hover: Scales slightly by `1.03` with a larger shadow `hover:bg-accent-hover` and `drop-shadow-glow-lg`.
* **Outline / Secondary:**
  * Base: Transparent background, `border border-zinc-700`, text `text-zinc-300`.
  * Hover: Border turns into neon accent with opacity `hover:border-accent/50`, text changes to `text-accent`.

### 3. Badges (`Badge`)
* **Standard Badge:** Compact padding `px-2.5 py-0.5`, background `bg-accent/10`, text `text-accent` (`#CCFF00`), uppercase font.

---

## 4. Brand Animations (Framer Motion)

Maintain a dynamic, modern feel using subtle micro-interactions:
* **Page transitions:** Smooth slide-up with opacity fade:
  * Initial: `{ opacity: 0, y: 25 }`
  * Animate: `{ opacity: 1, y: 0 }`
  * Transition: `duration: 0.5, ease: "easeOut"`
* **Checkmarks & Icons:** Spring-based pops:
  * Transition: `type: "spring", stiffness: 260, damping: 20`

---

## 5. Email Templates & Communications

Since email clients (Gmail, Outlook) do not support modern CSS (Flexbox, CSS variables, `backdrop-filter`), use clean inline table styling that respects the dark premium theme:

### Email Color Mapping
* **Background:** `#09090b` (Dark Charcoal)
* **Card Surface:** `#1c1c1e` (Dark Gray Panel)
* **Accent Color:** `#CCFF00` (Neon Lime)
* **Text Main:** `#FFFFFF` (White)
* **Text Sub:** `#A1A1AA` (Gray)

### Sample Table Structure for Email
```html
<table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #09090b; font-family: sans-serif; padding: 40px 20px;">
  <tr>
    <td align="center">
      <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color: #1c1c1e; border: 1px solid #27272a; border-radius: 16px; padding: 40px; text-align: left;">
        <!-- Header -->
        <tr>
          <td>
            <h1 style="color: #ffffff; font-size: 28px; font-weight: 900; text-transform: uppercase; margin-bottom: 20px; letter-spacing: 1px;">
              You're In!
            </h1>
            <p style="color: #a1a1aa; font-size: 14px; line-height: 1.6; margin-bottom: 30px;">
              Your enrollment has been successfully processed. Check details below to start your transformation.
            </p>
          </td>
        </tr>
        <!-- CTA Button -->
        <tr>
          <td>
            <a href="https://fitness-demo-six.vercel.app" style="display: inline-block; background-color: #CCFF00; color: #09090b; text-decoration: none; padding: 14px 28px; font-weight: bold; border-radius: 8px; text-transform: uppercase; letter-spacing: 1px; font-size: 14px;">
              Go to Dashboard
            </a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
```
