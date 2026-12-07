# BroChat 🤖
### A Friendly, Intelligent AI Chatbot

BroChat is a friendly AI companion designed to make conversations smarter, easier, and more engaging. Powered by Google's Gemini API, BroChat can understand user messages, maintain conversation context, and provide helpful responses through a simple, interactive chat interface.

## ✨ Features

- **AI-Powered Conversations:** Get intelligent responses using Google's Gemini API.
- **Multi-Turn Conversations:** BroChat remembers previous messages within the same conversation.
- **Context Management:** Maintains recent conversation history to provide context-aware responses.
- **Interactive Chat Interface:** Simple and user-friendly web interface.
- **Error Handling:** Handles invalid inputs and API errors.
- **Request Timeout:** Prevents requests from waiting indefinitely.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend server and API |
| Google Gemini API | AI response generation |

## 📁 Project Structure

```text
BroChat/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run BroChat locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/BroChat.git
```

### 2. Navigate to the Project Folder

```bash
cd BroChat
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add your Gemini API key:

```env
GOOGLE_API_KEY=your_gemini_api_key_here
PORT=3000
```

You can obtain an API key from [Google AI Studio](https://aistudio.google.com/).

### 5. Start the Server

```bash
npm run dev
```

### 6. Open BroChat

Visit:

```text
http://localhost:3000
```

Start chatting with BroChat!

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks whether the backend is running |
| POST | `/api/test` | Tests the Gemini API integration |
| POST | `/api/chat` | Sends messages and maintains conversation history |

### Example Chat Request

```json
{
  "conversationId": "conversation123",
  "message": "Hello, BroChat!"
}
```

### Example Response

```json
{
  "success": true,
  "conversationId": "conversation123",
  "reply": "Hello! How can I help you today?"
}
```

## 🧠 Conversation Management

BroChat maintains conversation history using a unique conversation ID.

- Each conversation has its own message history.
- Previous messages are included when generating new responses.
- The latest 10 message objects are retained for context.
- Conversation history is stored in server memory and resets when the server restarts.

## 🔐 Security

- API keys are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Never upload your actual API key to GitHub.
- Use `.env.example` as a template for environment configuration.

## 🧪 Testing

The application can be tested by:

1. Sending a message to BroChat.
2. Asking follow-up questions.
3. Providing personal information and checking whether BroChat remembers it within the conversation.
4. Testing multiple consecutive messages.
5. Checking how the application handles invalid inputs and API errors.

## 🎯 Project Objective

The objective of BroChat is to demonstrate practical integration of a Large Language Model (LLM) API into a web application, including conversation history management, context handling, custom system instructions, and backend API development.

## 🌐 Live Demo 

https://brochat-hdso.onrender.com/

## 👨‍💻 Author

**Mohamed Fahim U**

B.Tech – Information Technology

---

*BroChat – Your friendly AI chatbot.*
