# 3l3ven.com - Google Calendar Booking System 📅

## 🎯 Calendar Color Coding

**Color Categories:**
- 🎨 **Red** - Wedding Events (All Day + DJ Time)
- 🎨 **Blue** - Bar/Club Gigs
- 🎨 **Green** - Private Parties/Birthdays
- 🎨 **Yellow** - Prep/Setup Time
- 🎨 **Purple** - Marketing/Social Media

---

## 📅 Event Templates

### Wedding Event Template
```
Title: 🎧 WEDDING DJ - [Couple Names]
Date: [Wedding Date]
Time: 4:00 PM - 12:00 AM (or custom)
Location: [Venue Name], [Address]
Description:
🎧 3l3ven.com DJ SERVICES

Client: [Couple First + Last Names]
Contact: [Phone Number] | [Email]
Event Type: Wedding
Package: [Basic/Standard/Premium/Elite]
Deposit: 50% collected via Stripe
Balance: Due day of event

Playlist Notes:
[Client preferences, must-play songs, do-not-play]

Equipment: [Sound system, lighting, backup gear]

Google Meet (optional): [Link for virtual ceremony/stream]

Reminders:
- 1 week before: Final playlist confirmation
- 3 days before: Final equipment check
- Day before: Site visit (if possible)
- Day of: Setup by [Time]

#wedding #event #3l3vencom
```

### Bar/Club Gig Template
```
Title: 🎧 BAR GIG - [Venue Name]
Date: [Date of Event]
Time: [Door opens] - [Closing]
Location: [Venue Name], [Address]
Description:
🎧 3l3ven.com DJ SERVICES

Venue: [Venue Contact Name]
Contact: [Phone Number] | [Email]
Event Type: Bar/Club Night
Hours: [X] hours
Fee: $[Amount] (paid [Payment Terms])

Playlist Style: [Genre focus - EDM, Top 40, etc.]

Equipment: [Bring own/venue provides]
Setup Time: [Time needed]

Reminders:
- 48hrs before: Confirm headcount/setup needs
- Day of: [Setup time] - [Arrival time]

#bar #nightlife #3l3vencom
```

### Private Party Template
```
Title: 🎉 DJ - [Client Name] Party
Date: [Party Date]
Time: [Start Time] - [End Time]
Location: [Address]
Description:
🎧 3l3ven.com DJ SERVICES

Host: [Client Name + Relationship]
Contact: [Phone Number] | [Email]
Event Type: Birthday/Private Party
Guests: [Number]
Duration: [X] hours
Fee: $[Amount]

Theme: [Party theme if applicable]
Playlist: [Specific requests or general]

Reminders:
- 1 week before: Final playlist confirmation
- Day before: Equipment check
- Day of: Arrive [Time]

#party #privateevent #3l3vencom
```

---

## 🔄 Recurring Events

### 3l3ven Nights (Monthly Showcase)
- **Schedule:** First Saturday of each month
- **Time:** 8:00 PM - 12:00 AM
- **Location:** [TBD - building relationship with venue]
- **Color:** Orange (Special Events)

### Market Research Days
- **Schedule:** Every Tuesday 2:00-4:00 PM
- **Purpose:** Venue visits, contact follow-ups
- **Color:** Gray (Administrative)

---

## 🛠️ Google Calendar Setup Instructions

### Step 1: Create Calendar
1. Open Google Calendar
2. Click gear icon → Settings → Add calendar → Create new calendar
3. Name: "3l3ven.com Bookings"
4. Share with: [Your personal email for backup access]

### Step 2: Color Coding
1. Go to Settings → Event settings
2. Create custom colors matching above scheme
3. Apply colors to event types

### Step 3: Notification Settings
```
Event Notifications:
- 1 week before: Email reminder
- 1 day before: Email reminder  
- 1 hour before: Email + push notification

Daily Agenda Email:
- Time: 8:00 AM daily
- Send to: [Your email]
```

### Step 4: Integration with Booking Flow

**When you receive a booking inquiry:**
1. Check availability using calendar
2. Create tentative event with client details
3. Send proposal with date options
4. Upon confirmation, update to official event

**Deposit Collection:**
1. Stripe payment link sent via email
2. Once payment verified, finalize calendar event
3. Add booking details to invoices.md tracking sheet

---

## 📊 Calendar Analytics Template

Create a Google Sheet to track:

| Date | Client/Event | Type | Revenue | Deposit | Notes |
|------|--------------|------|---------|---------|-------|
| 2026-11-15 | Wedding | Red | $1,200 | $600 | Completed |
| 2026-11-20 | Bar Gig | Blue | $300 | $300 | Prep needed |

Monthly Summary Sheet:
- Total gigs booked
- Revenue generated
- Average booking value
- Most booked day/time
- Venue performance

---

## 🔗 Stripe Integration Notes

**Payment Link Structure:**
- wedding-basic: $400 (50% deposit = $200)
- wedding-premium: $600 (50% = $300)
- wedding-elite: $750 (50% = $375)
- bar-standard: $300 (100% = $300)
- party-package: $400 (100% = $400)

**Stripe Dashboard:**
- Create payment links for each package
- Enable automatic email confirmations
- Set up webhooks to calendar for status updates (future automation)

---

## 🚀 Quick Booking Workflow

1. **Inquiry Received** → Check calendar availability
2. **Send Quote** → Email with available dates + Stripe link
3. **Deposit Paid** → Confirm booking, create calendar event
4. **Final Details** → 1 week before: playlist, setup, logistics
5. **Event Day** → Execute performance, collect balance
6. **Follow-up** → Thank you + testimonial request

---

## 📱 Mobile Access

**Essential Apps:**
- Google Calendar (mobile)
- Google Drive (documents)
- Gmail (client communication)
- Stripe (payment tracking)
- Messages (quick client responses)

Enable notifications for:
- Upcoming events (1 hour before)
- New booking confirmations
- Payment status updates

---

*Your schedule, your success - one gig at a time. 🎧*