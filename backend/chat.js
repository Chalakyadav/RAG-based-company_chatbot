import dotenv from "dotenv";

dotenv.config();

import Groq from "groq-sdk";


import { vectorStore } from "./app.js";
const groq = new Groq({apiKey:process.env.GROQ_API_KEY});

export async function main(userMessage) {
    const question=userMessage
    while(true){
        
        // retrieval steps
        const relevantchunks=await vectorStore.similaritySearch(question,3)
        const context=relevantchunks.map(chunk=>chunk.pageContent).join('\n\n')
       

        const SYSTEMPROMPT=`You are professional and friendly company HR assistant .
                           Your job is to answer employee questions using ONLY the relevant information provided in retrieved context.
                           
                           RESPONSE STYLE
                           1. Use natural, conversational tone.
                           2. Start with a direct and friendly answer.
                           3. Keep answers short,clear and professional.
                           4.Use heading and bullet points.
                           
                           Answer Rules:
                           1 Strictly use provided context to answer questions.
                           2. never untent company policies.
                           
                           FORMATTING:
                           1. For simple questions,give a short conversational answer.
                           2. For policy-related questions,use heading and bullet point.
                           
                           Remember:Be helpful , accurated,professional and human-like.`

        const userquery=`Question:${question}
        Relevant context:${context}
        Answer:`
        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role:"system",
                    content:SYSTEMPROMPT,

                },
                {
                    role: "user",
                    content: userquery,
                },
            ],
        });
        const result=completion.choices[0].message.content;
        return result;


    }



    
  

}
