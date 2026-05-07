# Build Plan: Pulse Studio Management Platform

**Client:** Pulse Studio
**Total action points:** 10

This plan was generated from the approved action points. Items are ordered by build dependency — start at the top and work down.

---

### 1. Develop Class Schedule Module

_Category: `feature` · Priority: `high`_

Create a module to manage class schedules with attributes like date, time, instructor, room, capacity, and class type, visible to staff, members, and the public.

**Acceptance criteria:**
- Classes can be scheduled with date, time, capacity, and instructor.
- Class schedule is accessible by staff, members, and publicly viewable without login.
- System prevents scheduling conflicts or capacity overbooking.

---

### 2. Implement Member Management Module

_Category: `feature` · Priority: `high`_

Build a system to manage member profiles with personal details, package information, and payment history.

**Acceptance criteria:**
- Each member has a unique profile displaying name, contact info, photo, package details, classes remaining, and payment history.
- Profiles are editable by admin and accessible to respective members.

---

### 3. Create Booking System with Capacity Enforcement

_Category: `feature` · Priority: `high`_

Develop a booking portal where members can book classes, and the system enforces class capacity limits and updates package balances automatically.

**Acceptance criteria:**
- Members can book classes online with automatic package balance updates.
- System prevents booking beyond class capacity.
- Staff can manually book classes and override restrictions if necessary.

---

### 4. Build Attendance and Check-in Module

_Category: `feature` · Priority: `high`_

Design a check-in system for tracking member attendance, with options for front desk or instructor marking.

**Acceptance criteria:**
- Attendance can be marked by instructors or admin at the time of the class.
- Attendance data feeds into reporting for insights on member participation.

---

### 5. Develop Packages and Pricing Management Module

_Category: `feature` · Priority: `high`_

Create a subsystem for defining and managing packages, including durations and prices.

**Acceptance criteria:**
- Admin can create, update, and delete class packages with associated prices.
- Members can purchase and see current package information in their profile.

---

### 6. Implement Payments and Invoicing System

_Category: `feature` · Priority: `high`_

Design a feature to record payments against member accounts and view outstanding dues.

**Acceptance criteria:**
- Staff can record payments and generate invoices for member transactions.
- A report view shows outstanding payments and total daily/monthly collection.

---

### 7. Develop Instructor Portal

_Category: `feature` · Priority: `medium`_

Create a portal for instructors to view their scheduled classes, the roster, and mark attendance.

**Acceptance criteria:**
- Instructors have individual logins to view only their schedule and manage attendance.
- Instructors can mark attendance for their classes directly through their portal.

---

### 8. Implement Branch-level Access Control

_Category: `feature` · Priority: `medium`_

Set up access controls that restrict staff to viewing and managing their respective branch data, while the owner can access consolidated information.

**Acceptance criteria:**
- Branch staff can only access and manage data pertinent to their specific location.
- Owner has access to data for all locations across branches.

---

### 9. Create Public Class Schedule Page

_Category: `ui` · Priority: `medium`_

Develop a publicly accessible page listing current class schedules to encourage walk-ins without requiring login.

**Acceptance criteria:**
- Public can view class schedules without the need for login or subscription.
- Schedule page is updated in real-time with accurate class availability.

---

### 10. Design Owner Dashboard and Reports

_Category: `feature` · Priority: `medium`_

Build a dashboard for the owner to monitor daily operations and generate weekly/monthly reports.

**Acceptance criteria:**
- Daily dashboard displays total classes, attendance, and payment collection.
- Reports include weekly class type popularity, instructor performance, and monthly financial summaries.

