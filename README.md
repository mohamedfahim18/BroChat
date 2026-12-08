# BroChat 🤖

### A Friendly, Intelligent AI Chatbot

BroChat is an AI-powered chatbot built using Google's Gemini API. It generates intelligent, context-aware responses and supports multi-turn conversations through a simple and interactive web interface.

## ✨ Features

- **Gemini API Integration:** Generates intelligent responses using Google's Gemini API.
- **Multi-Turn Conversations:** Maintains conversation history and uses previous messages as context.
- **Context Management:** Retains the latest 10 message objects to manage conversation context efficiently.
- **Custom System Prompt:** Defines BroChat's identity, personality, and response behaviour.
- **Error Handling:** Handles API failures, invalid requests, and other errors.
- **Request Timeout:** Prevents requests from waiting indefinitely.
- **Interactive Interface:** Provides a simple and user-friendly chat experience.

## 🛠️ Tech Stack

| Technology        | Purpose                |
| ----------------- | ---------------------- |
| HTML              | Page structure         |
| CSS               | User interface styling |
| JavaScript        | Frontend functionality |
| Node.js           | Backend runtime        |
| Express.js        | Backend framework      |
| Google Gemini API | AI response generation |

## 🤖 AI Model

BroChat uses Google's **Gemini 3.5 Flash Lite** model through the Gemini API to generate intelligent and context-aware responses.

**Model ID:** `gemini-3.5-flash-lite`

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
├── package-lock.json
└── README.md
```

## 🚀 Run Locally

### Prerequisites

- Node.js
- npm
- Google Gemini API key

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

Create a `.env` file in the root directory and add:

```env
GOOGLE_API_KEY=your_gemini_api_key
PORT=3000
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

### 4. Start the Application

```bash
npm run dev
```

Open the following URL in your browser:

```text
http://localhost:3000
```

## 🔌 API Endpoints

| Method | Endpoint    | Description                                        |
| ------ | ----------- | -------------------------------------------------- |
| GET    | `/`         | Checks the server and serves the application       |
| POST   | `/api/chat` | Processes user messages and generates AI responses |
| POST   | `/api/test` | Tests the Gemini API connection                    |

## 🧠 Conversation Management

- Each conversation is identified by a unique conversation ID.
- Previous messages are retrieved and included when generating new responses.
- The latest 10 message objects are retained for context.
- Conversation history is stored in server memory.
- Conversation history resets when the server restarts.

## 🔐 Security

- API keys are stored using environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- The `.env.example` file provides a template for environment configuration.
- Actual API keys are never committed to GitHub.

## 🧪 Testing

The application can be tested locally to verify:

- Gemini API integration and response generation.
- Multi-turn conversations across consecutive messages.
- Retention of previous conversation context.
- Context window management.
- API error handling and request timeout behaviour.

## 📸 Screenshots

### BroChat Interface

![BroChat Interface](Screenshots/Screenshot_1.png)

### Multi-Turn Conversation

![BroChat Conversation](Screenshots/Screenshot_2.png)

## 👨‍💻 Author

**Mohamed Fahim U**
B.Tech – Information Technology

---

*BroChat – Your friendly AI chatbot.*
