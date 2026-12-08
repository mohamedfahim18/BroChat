# BroChat 🤖
### A Friendly, Intelligent AI Chatbot

BroChat is an AI-powered chatbot built using Google's Gemini API. It provides intelligent, context-aware responses and supports multi-turn conversations through a simple, interactive web interface.

## ✨ Features

- **Gemini API Integration:** Generates intelligent responses using Google's Gemini API.
- **Multi-Turn Conversations:** Maintains conversation history and remembers previous messages.
- **Context Management:** Retains the latest 10 message objects to manage conversation context.
- **Custom System Prompt:** Defines BroChat's identity, personality, and response behaviour.
- **Error Handling:** Handles API failures, invalid requests, and other errors.
- **Request Timeout:** Prevents requests from waiting indefinitely.
- **Interactive Interface:** Provides a simple and user-friendly chat experience.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| Google Gemini API | AI response generation |

## 📁 Project Structure

```text
BroChat/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server/
│   └── server.js
├── Screenshots/
│   ├── Screenshot_1.png
│   └── Screenshot_2.png
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/mohamedfahim18/BroChat.git
cd BroChat
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
GOOGLE_API_KEY=your_gemini_api_key
PORT=3000
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

### 4. Start the Application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🧠 Conversation Management

- Each conversation is identified by a unique conversation ID.
- Previous messages are included when generating new responses.
- The latest 10 message objects are retained for context.
- Conversation history is stored in server memory and resets when the server restarts.

## 🔐 Security

- API keys are stored using environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Actual API keys are never committed to GitHub.

## 📸 Screenshots

### BroChat Interface

![BroChat Interface](Screenshots/Screenshot_1.png)

### Multi-Turn Conversation

![BroChat Conversation](Screenshots/Screenshot_2.png)

## 🌐 Live Demo

[**Try BroChat Here**](https://brochat-hdso.onrender.com/)

## 👨‍💻 Author

**Mohamed Fahim U**  
B.Tech – Information Technology

---

*BroChat – Your friendly AI chatbot.*
