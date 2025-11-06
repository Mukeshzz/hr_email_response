# 🧑‍💼 HR Candidate Email Response Tool

A simple yet functional web application that helps HR professionals quickly send **Selection** or **Rejection** email responses to job candidates using predefined templates.

Built using **React (Frontend)**, **Tailwind CSS (Styling)**, and **Node.js + Express (Backend)**.

---

## 🚀 Features

✅ Input candidate details (Name, Email, Position)  
✅ Choose status — **Selected** or **Rejected**  
✅ Auto-generate email content from predefined templates  
✅ Preview email before sending  
✅ Send email using backend email service (Nodemailer)  
✅ Display success/error messages  
✅ Mobile responsive and clean UI (Tailwind CSS)

---

## 🧠 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Email | Nodemailer (Gmail or SMTP configuration) |

---

## 📂 Project Structure

```
hr-email-response-tool/
├── backend/
│   ├── index.js
│   ├── emailTemplates.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   └── EmailForm.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/hr-email-response-tool.git
cd hr-email-response-tool
```

### 2. Setup Backend (Node.js)
```bash
cd backend
npm install
```

#### Create a `.env` file in the backend folder:
```env
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=your-app-password
```

> 💡 For Gmail, enable **App Passwords** under your Google Account → Security → App Passwords.

#### Start the backend server
```bash
npm start
```
Server runs on: `http://localhost:5000`

---

### 3. Setup Frontend (React)
```bash
cd ../frontend
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

---

## 🧩 How It Works

1. **User fills the form** with candidate details.  
2. **Selects** either “Selected” or “Rejected”.  
3. Email **template is automatically generated** with placeholders replaced.  
4. Clicks **Preview** to confirm email.  
5. Clicks **Send Email** → request sent to backend API.  
6. Backend uses **Nodemailer** to send the email.  
7. Success or error message is shown.

---

## 💌 Email Templates

### ✉️ Selection Template
```
Dear [Candidate Name],

We are pleased to inform you that you have been selected for the position of [Position].

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
```

### 📩 Rejection Template
```
Dear [Candidate Name],

Thank you for applying for the position of [Position].

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
```

---

## 🧑‍💻 API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| `POST` | `/api/send-email` | Sends an email using provided candidate data |

### Example Request Body
```json
{
  "name": "John Doe",
  "email": "johndoe@gmail.com",
  "position": "Frontend Developer",
  "status": "Selected"
}
```

---

## 🧾 Example `.env` Configuration

```env
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=your-app-password
```

---


## 🪄 License

This project is open-source and available under the **MIT License**.
