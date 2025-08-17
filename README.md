# Migrate Mate - Subscription Cancellation Flow Challenge

# Migrate Mate – Subscription Cancellation Flow Challenge

## Implementation Overview

This project implements the **Migrate Mate subscription cancellation flow** as designed in the provided Figma file. The focus was on creating a **pixel-perfect UI**, handling complex user journeys, and preparing for A/B downsell testing and backend integration.

### Key Features
- **Two user paths**:
  - **Found a Job** → detailed survey, visa info, confirmation
  - **Still Looking** → downsell offer, accept/decline → confirmation
- **Responsive design** for both mobile and desktop
- **Interactive components** with proper state management
- **Clean routing** between profile and cancellation flows

---

## Architecture Decisions

- **Framework**: Next.js (App Router) with React + TypeScript
- **Styling**: Tailwind CSS (pixel-perfect fidelity to Figma)
- **Component Structure**:
  - `app/cancel/page.tsx` → Main cancellation flow
  - `app/cancel/JobSearchOngoing.tsx` → Discount offer component
- **State Management**: React hooks
- **Database Integration**: Supabase (frontend ready, backend wiring pending)

---

## Security Implementation

- **Input validation** on all form fields
- **Client-side error boundaries** to prevent crashes
- **Prepared for Supabase Row-Level Security (RLS)**
- Secure handling of mock user data (per challenge scope)

---

## A/B Testing Approach

- **Frontend prepared** for deterministic variant assignment
- UI supports **Variant A (no offer)** and **Variant B (discount offer)**
- State management tracks user’s variant path
- **Backend persistence (cancellations.downsell_variant)** to be implemented with Supabase

---

## Setup Instructions

1. **Clone this repository** `git clone [repo]`
2. **Install dependencies**: `npm install`
3. **Set up local database**: `npm run db:setup`
4. **Start development**: `npm run dev`

## Implementation Status
- ## Fully Implemented
  - Pixel-perfect UI (desktop + mobile)
  - Complete cancellation journey with interactive states
  - Responsive design
  - Client-side validation & error handling

- ## Partially Implemented
  - Database persistence (frontend ready, needs Supabase integration)
  - Deterministic A/B testing logic (UI done, backend persistence pending)

- ## Pending
 - Full RLS policy implementation
 - Payment processing stubs
 - Email notifications (out of scope)