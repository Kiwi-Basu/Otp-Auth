# 🚀 OTP Email Verification System  
A complete **Email OTP Verification** system built with:

- **Node.js + Express** (backend)
- **Nodemailer (Gmail SMTP)** for sending OTP
- **React + Vite** (frontend)
- **Tailwind CSS** for UI styling
- **LocalStorage** to store email temporarily

User enters email → receives OTP → verifies → success/failure.

## 📁 Project Structure

```
Auth-otp-verification/
│
├── authentication-backend/          
│   ├── server.js
│   ├── sendEmail.js
│   ├── views/
│   ├── package.json
│   ├── .gitignore
│   └── .env (NOT INCLUDED)
│
├── authentication-frontend/         
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmailComponent.jsx
│   │   │   ├── OtpComponent.jsx
│   │   │   ├── Success.jsx
│   │   │   └── Failure.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   ├── .gitignore
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Backend Setup

### Install dependencies
```
cd authentication-backend
npm install
```

### Create .env
```
PORT=4000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Start backend
```
npm start
```

## 🖥️ Frontend Setup

### Install dependencies
```
cd authentication-frontend
npm install
```

### Start frontend
```
npm run dev
```

## 🔐 OTP Flow
- Enter email → send OTP  
- Enter OTP → verify  
- Resend OTP → regenerate  

## 📡 API Endpoints

### POST /sendEmail
```
{ "email": "user@example.com" }
```

### POST /verifyOtp
```
{ "Otp": "123456" }
```

### POST /resendOtp
```
{ "email": "user@example.com" }
```

## 🛡️ Security
- .env not included  
- Gmail App Password required  
- OTP stored in memory (demo only)

## 🎨 Components
- EmailComponent.jsx  
- OtpComponent.jsx  
- Success.jsx  
- Failure.jsx  
