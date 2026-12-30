
# Smart Waste Collection & Recycling Platform

A full-stack web application for managing waste collection and recycling activities. The platform connects Customers, Operators, and Admins to make waste management easier and more organized.

## Live Website

https://smart-waste-platform-client-sigma.vercel.app/

## GitHub Repositories

**Client:**  
https://github.com/sabikunnahar04/smart-waste-platform-client

**Server:**  
https://github.com/sabikunnahar04/smart-waste-platform-server

## Live Backend

https://smart-waste-platform-server-five.vercel.app

## Project Overview

This platform allows customers to request waste collection, track pickup requests, make online payments, and learn about recycling. Operators manage collection activities, while Admins control and monitor the platform.

## User Roles

### Customer
- Create waste pickup requests.
- Track and manage pickup requests.
- View collection and recycling information.
- Make online payments.
- View payment history.
- Manage profile.
- Use the AI Recycling Assistant.

### Operator
- View assigned pickup requests.
- Schedule waste collection.
- Record collected waste weights.
- Submit recycling information.
- Manage assigned collection activities.

### Admin
- Manage waste categories.
- Manage operators and service areas.
- Approve and reject pickup requests.
- Assign operators to requests.
- View platform statistics and analytics.

## Key Features

- Role-based authentication and authorization.
- Google login.
- Dynamic waste categories.
- Customer, Operator, and Admin dashboards.
- Waste pickup request management.
- Collection scheduling and tracking.
- Automatic final fee calculation.
- Stripe online payment integration.
- Payment history.
- Recycling information management.
- AI-powered recycling chatbot.
- Cloudinary image uploads.
- MongoDB notification system.
- Toast notifications.
- Responsive design for desktop, tablet, and mobile.
- Loading states and custom error pages.

## Technologies Used

**Frontend:** Next.js, React, JavaScript, Tailwind CSS, Shadcn UI, Lucide React, Framer Motion, Sonner.

**Backend:** Node.js, Express.js, MongoDB Native Driver.

**Authentication & Integrations:** Better Auth, Stripe, Cloudinary, Google Gemini AI.

**Deployment:** Vercel, MongoDB Atlas.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sabikunnahar04/smart-waste-platform-client.git
```

### 2. Navigate to the Project Directory

```bash
cd smart-waste-platform-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file and configure the required client-side environment variables for the backend API and authentication.

Do not commit private credentials or secret keys to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Project Goal

The goal of this project is to provide an easy-to-use platform where customers can request waste collection services, track their pickup requests, make payments, and learn about recycling. It helps promote proper waste management and a cleaner environment.

---

