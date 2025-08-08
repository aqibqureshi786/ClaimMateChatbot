# ClaimMate AI 💬💼

ClaimMate AI is a medical billing assistant chatbot developed using **React** for the frontend and **FastAPI** as the backend. It uses **Google Gemini API** for AI-powered responses, and helps users deal with insurance denials, reconsiderations, appeals, and more.

---

## 🧠 Features

- Chat interface for submitting claim-related queries
- AI-powered responses for insurance claim denials
- Specific solutions based on insurance plans, CPT codes, etc.
- Generates comments for appeals, reconsiderations, and follow-ups
- Built with extensibility and customization in mind

---

## 🛠️ Tech Stack

| Area       | Technology             |
|------------|------------------------|
| Frontend   | React, Plain CSS       |
| Backend    | FastAPI                |
| AI Model   | Gemini 1.5 Flash (via Google Generative AI) |
| Styling    | Plain CSS (no Tailwind) |
| Deployment | Localhost / Optional Cloud Hosting |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-aqibqureshi786/ClaimMate-AI.git
cd ClaimMate-AI
```

---

### 2. Setup the Backend (FastAPI)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # On Windows
pip install -r requirements.txt
```

Create a `.env` file in the backend directory:

```
GEMINI_API_KEY=your_google_gemini_api_key
```

Run the FastAPI server:

```bash
uvicorn main:app --reload
```

Default URL: [http://localhost:8000](http://localhost:8000)

---

### 3. Setup the Frontend (React)

```bash
cd ../frontend
npm install
npm start
```

App will run at [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
claimmate-ai/
├── backend/
│   ├── main.py
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
```

---

## 🤖 System Prompt (AI Behavior)

> “You are **ClaimMate AI**, a medical billing assistant created by **Aqib**. Your job is to assist users with claim-related issues by providing specific, accurate, and policy-based solutions. Help generate comments for appeals, reconsiderations, and any other billing communications.”

---

## 📌 Notes

- Plain CSS is used for styling for easier compatibility
- Tailwind CSS was initially planned but skipped due to setup issues
- This project can be expanded with authentication, memory, logging, etc.

---

## 📃 License

This project is licensed under the MIT License.

---

## 🙌 Acknowledgments

- OpenAI for GPT & Gemini APIs
- FastAPI for backend simplicity
- React for UI power
