
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {GoogleGenAI} from "@google/genai";

dotenv.config();

const app=express();
const PORT=process.env.PORT||3000;

app.use(express.static("public"));

app.use(cors());
app.use(express.json());

if(!process.env.GOOGLE_API_KEY){
    console.error("GOOGLE_API_KEY is missing.");
    process.exit(1);
}

const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_API_KEY
});

const conversations={};

const systemPrompt=`
You are BroChat, an independent AI assistant.
Your name is BroChat.
You are powered by Google's Gemini technology.
If someone asks your name, introduce yourself as BroChat.
Never introduce yourself as Gemini.
Be friendly, helpful and clear.
`;

async function getAIResponse(messages){
    let timer;

    try{
        return await Promise.race([
            ai.models.generateContent({
                model:"gemini-3.5-flash-lite",
                contents:messages,
                config:{
                    systemInstruction:systemPrompt
                }
            }),
            new Promise((_,reject)=>{
                timer=setTimeout(()=>{
                    reject(new Error("Request timed out. Please try again."));
                },30000);
            })
        ]);
    }finally{
        clearTimeout(timer);
    }
}

app.get("/",(req,res)=>{
    res.json({
        message:"BroChat AI Backend is running"
    });
});

app.post("/api/test",async(req,res)=>{
    try{
        const {message}=req.body;

        if(!message||typeof message!=="string"||!message.trim()){
            return res.status(400).json({
                success:false,
                error:"Please provide a valid message."
            });
        }

        const response=await getAIResponse(message.trim());

        res.json({
            success:true,
            reply:response.text
        });

    }catch(error){
        console.error("API Error:",error.message);

        res.status(error.message.includes("timed out")?504:500).json({
            success:false,
            error:error.message||"Something went wrong."
        });
    }
});

app.post("/api/chat",async(req,res)=>{
    try{
        const {conversationId,message}=req.body;

        if(!conversationId||typeof conversationId!=="string"||!message||typeof message!=="string"||!message.trim()){
            return res.status(400).json({
                success:false,
                error:"Valid conversation ID and message are required."
            });
        }

        const history=conversations[conversationId]||[];

        const recentMessages=[
            ...history.slice(-10),
            {
                role:"user",
                parts:[{text:message.trim()}]
            }
        ];

        const response=await getAIResponse(recentMessages);
        const reply=response.text;

        if(!reply){
            throw new Error("AI returned an empty response.");
        }

        const updatedHistory=[
            ...recentMessages,
            {
                role:"model",
                parts:[{text:reply}]
            }
        ];

        conversations[conversationId]=updatedHistory.slice(-10);

        res.json({
            success:true,
            conversationId,
            reply
        });

    }catch(error){
        console.error("Chat API Error:",error.message);

        res.status(error.message.includes("timed out")?504:500).json({
            success:false,
            error:error.message||"Something went wrong."
        });
    }
});

app.listen(PORT,()=>{
    console.log(`BroChat AI server running on port ${PORT}`);
});
