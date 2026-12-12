# DriveEase – Premium Car Rentals 🚗

**Your Journey, Your Choice.**

DriveEase is a modern, responsive car rental website prototype built using React.js and CSS. It allows users to explore available vehicles, compare their specifications, view rental services, and submit rental enquiries through an interactive interface.

## 🌐 Project Overview

DriveEase provides a simple and user-friendly experience for people exploring car rental options.

The project focuses on responsive UI development, reusable React components, interactive vehicle comparison, and client-side form validation.

## ✨ Features

- **Responsive Design:** Works across desktop, tablet, and mobile screens.
- **Navigation Bar:** Smooth navigation between website sections.
- **Hero Section:** Attractive landing section introducing the brand.
- **Vehicle Listings:** Displays sample rental vehicles with their specifications.
- **Vehicle Comparison:** Select vehicles and compare their features.
- **Services Section:** Highlights the services offered by DriveEase.
- **Enquiry Form:** Collects customer and rental information.
- **Form Validation:** Validates required fields, email, Indian phone numbers, and rental dates.
- **Mobile Navigation:** Hamburger menu for smaller screens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Lucide React | Icons |

## 📂 Project Structure

```text
DriveEase/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Cars.jsx
│   │   └── Contact.jsx
│   ├── styles/
│   │   ├── Navbar.css
│   │   ├── Hero.css
│   │   ├── Cars.css
│   │   └── Contact.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/jayantt19/DriveEase.git
```

### 2. Navigate to the Project

```bash
cd DriveEase
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🧠 Implementation Approach

- Used a component-based architecture to separate the website into manageable sections.
- Used React `useState` to manage vehicle selection and form interactions.
- Used plain CSS to maintain control over styling and responsive layouts.
- Implemented custom JavaScript validation for the enquiry form.
- Used anchor links for navigation because the project is a single-page website.

These decisions keep the implementation simple, maintainable, and appropriate for the assignment requirements.

## ⚠️ Project Limitations

This is a frontend-only prototype.

- Vehicle information and prices are sample data.
- Enquiry form submissions are not sent to a backend.
- No database or authentication system is connected.
- No real-time vehicle availability or booking functionality is implemented.
- No payment gateway is integrated.

## 🔮 Future Improvements

- Backend integration using Node.js and Express.
- MongoDB database for vehicles and enquiries.
- Real-time vehicle availability.
- User authentication.
- Booking management system.
- Email notifications for enquiries.

## 👨‍💻 Author

**Jayant Kumar Sharma**

- GitHub: [@jayantt19]
