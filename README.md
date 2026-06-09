# AI Language Translator

AI-powered language translator web application built using React, Redux Toolkit, FastAPI, and Python. The application translates text into multiple languages with additional features like text-to-speech, copy-to-clipboard, and responsive modern UI.

---

## Features

* Multi-language text translation
* FastAPI backend integration
* Redux Toolkit state management
* Text-to-speech support
* Copy translated text
* Responsive dark-themed UI
* Error handling and loading states

---

## Tech Stack

### Frontend

* React.js
* Redux Toolkit
* Tailwind CSS
* Axios

### Backend

* FastAPI
* Python
* Deep Translator

---

## Project Structure

```bash
translator-app/
│
├── frontend/
│
├── backend/
│
└── README.md
```

---

## Installation

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

---

## API Endpoint

```bash
POST /translate
```

### Request Body

```json
{
  "text": "Hello World",
  "target": "hi"
}
```

---

## Future Improvements

* Auto language detection
* Voice input support
* Translation history
* Authentication system
* Real-time language swap

---

## Author

Dhruv Ramesh Dekate
