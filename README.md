# BroChat 🤖
### A Friendly, Intelligent AI Chatbot

BroChat is an AI chatbot powered by Google's Gemini API. It supports intelligent conversations, maintains chat history, and provides context-aware responses through a simple web interface.

## ✨ Features

- Gemini-powered AI responses
- Multi-turn conversations with conversation history
- Context management (retains the latest 10 messages)
- Custom system instructions
- Error handling and request timeout

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **AI:** Google Gemini API

## 📁 Project Structure

```text
BroChat/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server/
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Run Locally

**1. Clone the repository**
```bash
git clone https://github.com/mohamedfahim18/BroChat.git
cd BroChat
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root directory:

```env
GOOGLE_API_KEY=your_gemini_api_key
PORT=3000
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**4. Start the server**
```bash
npm run dev
```

**5. Open:** http://localhost:3000

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Server health check |
| POST | `/api/test` | Test Gemini API |
| POST | `/api/chat` | Send messages and maintain conversation history |

## 🧠 Conversation Management

- Each conversation uses a unique ID.
- Previous messages provide context for new responses.
- The latest 10 message objects are retained.
- History is stored in server memory and resets when the server restarts.

## 🔐 Security

- API keys are stored in environment variables.
- `.env` is excluded from Git using `.gitignore`.
- Never commit your actual API key.

## Screenshots:
![BroChat Interface](Screenshot_1.png)

![BroChat Conversation](Screenshot_4.png)


## 🌐 Live Demo

[BroChat – Try it here](https://brochat-hdso.onrender.com/)

## 👨‍💻 Author

**Mohamed Fahim U**  
B.Tech – Information Technology

---

*BroChat – Your friendly AI chatbot.*
