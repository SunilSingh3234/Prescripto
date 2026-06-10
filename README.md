# 🏥 Prescripto - Doctor Appointment Booking System

A Full Stack **MERN (MongoDB, Express.js, React.js, Node.js)** Healthcare Appointment Booking Platform that connects patients, doctors, and administrators in a single system.

Prescripto allows patients to book appointments with doctors, doctors to manage their appointments, and administrators to manage doctors and monitor the platform through a dedicated admin dashboard.

---

## 🚀 Features

### 👤 Patient Features
- User Registration & Login
- Browse Available Doctors
- Filter Doctors by Specialization
- View Doctor Profiles
- Book Appointments Online
- Manage My Appointments
- Update User Profile
- Secure Authentication

### 👨‍⚕️ Doctor Features
- Doctor Login
- View Appointment Requests
- Accept Appointments
- Reject Appointments
- Manage Profile Information
- View Earnings Dashboard
- Track Patient Appointments

### 👨‍💼 Admin Features
- Admin Authentication
- Add New Doctors
- Manage Existing Doctors
- View All Appointments
- Monitor Platform Activity
- Manage Users and Doctors

### 💳 Payment Features
- Razorpay Payment Gateway Integration
- Secure Online Payments
- Appointment Payment Management

---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS
- React Toastify
- Vite

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Cloudinary
- Multer
- Razorpay
- Validator
- Dotenv
- CORS

## Database
- MongoDB Atlas

---

# 📂 Project Structure

```bash
Prescripto/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Banner.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── RelatedDoctors.jsx
│   │   │   ├── SpecialtyMenu.jsx
│   │   │   └── TopDoctors.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AppContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Appointment.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   ├── MyProfile.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── About.jsx
│   │   │   └── Login.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── admin/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AdminContext.jsx
│   │   │   ├── AppContext.jsx
│   │   │   └── DoctorContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   ├── Doctor/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# 📦 Frontend Dependencies

Install frontend dependencies:

```bash
cd frontend
npm install
```

### Packages Used

```json
{
  "@tailwindcss/vite": "^4.1.16",
  "axios": "^1.12.2",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.4",
  "react-toastify": "^11.0.5",
  "tailwindcss": "^4.1.16"
}
```

---

# 📦 Admin Panel Dependencies

Install admin panel dependencies:

```bash
cd admin
npm install
```

### Packages Used

```json
{
  "@tailwindcss/vite": "^4.1.17",
  "axios": "^1.13.2",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.5",
  "react-toastify": "^11.0.5",
  "tailwindcss": "^4.1.17"
}
```

---

# 📦 Backend Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

### Packages Used

```json
{
  "bcrypt": "^6.0.0",
  "cloudinary": "^2.8.0",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.1.0",
  "jsonwebtoken": "^9.0.2",
  "mongoose": "^8.19.3",
  "multer": "^2.0.2",
  "razorpay": "^2.9.6",
  "validator": "^13.15.20"
}
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGODB_URI=your_mongodb_uri

JWT_SECRET=your_jwt_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

---

# 🚀 Installation & Setup

## Clone Repository

```bash
git clone https://github.com/SunilSingh3234/Prescripto.git
cd Prescripto
```

## Install Dependencies

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Admin Panel

```bash
cd admin
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run server
```

---

# 📸 Project Screenshots

## 🏠 Home Page

<img width="1621" height="848" alt="Screenshot 2026-06-10 101922" src="https://github.com/user-attachments/assets/8deba021-de1d-4731-bdf0-fb02a74cd87e" />


## 👨‍⚕️ Doctors Page

<img width="1642" height="847" alt="Screenshot 2026-06-10 101957" src="https://github.com/user-attachments/assets/4f53236c-0494-4abd-a297-7dd4b804f4fe" />


## 📅 About Us page

<img width="1620" height="815" alt="Screenshot 2026-06-10 102012" src="https://github.com/user-attachments/assets/a9df66e9-8475-44d4-be33-25c664201687" />


## 👤 Contact US Page About Doctor

<img width="1568" height="817" alt="Screenshot 2026-06-10 102023" src="https://github.com/user-attachments/assets/9c0ffb9c-54b1-44d3-9098-bb5e11b4f0ea" />


## 🔐 Login Page

<img width="1528" height="761" alt="Screenshot 2026-06-10 102032" src="https://github.com/user-attachments/assets/85e24c88-5a7f-409c-92ef-fced56a7798e" />


# 🔒 Authentication

The project implements secure authentication using:

- JWT (JSON Web Token)
- Password Hashing using Bcrypt
- Protected Routes
- Role-Based Access Control
  - Patient
  - Doctor
  - Admin

---

# 🎯 Future Enhancements

- Video Consultation
- Email Notifications
- Prescription Upload System
- Doctor Reviews & Ratings
- Appointment Reminders
- Medical History Management
- Multi-Language Support

---

# 👨‍💻 Author

**Sunil Singh**

B.Tech Computer Science Engineer  
Full Stack MERN Developer

<div align="center">

## 🏥 Prescripto

### Smart Healthcare Appointment Booking Platform

Built with ❤️ using MERN Stack

**MongoDB • Express.js • React.js • Node.js**

</div>
