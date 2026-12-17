# 💙 A Little Something

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=700&size=35&duration=3000&pause=1000&color=6689E8&center=true&vCenter=true&width=650&lines=A+Little+Something...;One+Question.+One+Answer.;Maybe+The+Beginning+Of+Something+Beautiful." alt="Typing SVG" />

### A little website. A simple question. A possible beautiful memory.

<br>

![Made with Love](https://img.shields.io/badge/Made_with-💙_Love-6689E8?style=for-the-badge)
![Google Apps Script](https://img.shields.io/badge/Google-Apps_Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white)
![HTML](https://img.shields.io/badge/Frontend-HTML%20%2B%20CSS%20%2B%20JS-E34F26?style=for-the-badge&logo=html5&logoColor=white)

</div>

---

## 🌷 The Idea

What if asking someone out didn't have to be an ordinary text message?

**A Little Something** is a tiny, personalized date-invitation website built with HTML, CSS, JavaScript, and Google Apps Script.

It starts with a simple greeting, leads to one important question, and gives the person complete freedom to choose their answer.

No pressure. No expectations. Just a little something made with thought.

---

## ✨ Features

| Feature | Description |
|---|---|
| 💌 Personal Welcome | A personalized opening screen |
| ❤️ Interactive Question | A simple Yes / No invitation |
| 📍 Location Selection | Choose a favourite spot, let Vaishnav decide, or suggest a place |
| 📅 Date Picker | Select the perfect date |
| ⏰ Time Selection | Choose a convenient time |
| 📧 Email Integration | Receive a Google Calendar invitation |
| ☕ Calendar Booking | Automatically creates a 2-hour event |
| 🔔 Smart Reminder | Sends a reminder on the date itself |
| 🔒 Single Booking | Prevents multiple successful bookings |

---

## 🎨 A Little Look Inside

<div align="center">

### 01 — The Welcome

*Every little story starts somewhere.*

### 02 — The Question

*One question. Two possible answers. No pressure.*

### 03 — The Planning

*Pick a place, date, and time.*

### 04 — The Confirmation

*It's a date! 🎉*

</div>

---

## ⚙️ Tech Stack

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-4285F4?style=flat-square&logo=googleappsscript&logoColor=white)
![Google Calendar](https://img.shields.io/badge/Google_Calendar-4285F4?style=flat-square&logo=googlecalendar&logoColor=white)

</div>

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Google Apps Script
- **Database / Storage:** Google Apps Script Properties Service
- **Calendar:** Google Calendar API (Apps Script Calendar service)
- **Email:** Google Apps Script Mail Service

---

## 🧠 How It Works

```mermaid
flowchart TD
    A["💙 Welcome Screen"] --> B["💌 The Question"]
    B --> C{"Would you like to go on a date?"}
    C -->|Yes| D["📅 Choose Date & Time"]
    C -->|No| E["🙂 No worries"]
    D --> F["📍 Select a Place"]
    F --> G["📧 Enter Email"]
    G --> H["☕ Save Our Date"]
    H --> I["📆 Google Calendar Event"]
    I --> J["💌 Confirmation"]
    J --> K["🔔 Date-day Reminder"]
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

### 2. Open Google Apps Script

Visit [Google Apps Script](https://script.google.com/) and create a new project.

### 3. Add the files

Create these two files:

```text
📁 A-Little-Something
 ├── Code.gs
 └── Index.html
```

- Paste the backend JavaScript into `Code.gs`.
- Paste the website HTML into `Index.html`.

### 4. Configure your email

Inside `Code.gs`, replace:

```javascript
const MY_EMAIL = 'your-email@gmail.com';
```

with your own email address.

### 5. Configure the timezone

Set the project timezone to:

```text
Asia/Kolkata
```

### 6. Set up reminders

Run the `setup()` function once from the Apps Script editor and authorize the requested permissions.

### 7. Deploy

1. Click **Deploy → New deployment**.
2. Select **Web app**.
3. Set the access permissions appropriately.
4. Deploy and copy your web app URL.

And that's it. Your little invitation website is live!

---

## 💙 The Philosophy

This project isn't about complicated technology, massive databases, or hundreds of features.

It's about taking something as simple as asking a question and making it a little more memorable.

Sometimes, the smallest projects carry the biggest intentions.

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=600&size=25&duration=3500&pause=1200&color=6689E8&center=true&vCenter=true&width=600&lines=Made+with+a+little+thought.;Designed+with+a+little+love.;And+sent+with+a+little+courage.+%F0%9F%92%99" alt="Made with love" />

### Made by Vaishnav

*One question. One possibility. One little something.*

</div>
