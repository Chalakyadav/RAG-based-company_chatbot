import cors from 'cors'
import express from 'express'
import { main } from './chat.js'

const app=express();
app.use(cors());
app.use(express.json());
app.post("/chat",async(req,res)=>{
    try{
        console.log("chat api hit")

        const message=req.body.message;
        console.log("user message",message)
        console.log("calling rag")
        const result=await main(message)
        console.log("ragf res[inse",result)

        res.json({
            message:result
        });

    }
    catch(error){
        console.log(error)
    }
    
    
} )

app.listen(5000,()=>{
    console.log("server is running")
});
