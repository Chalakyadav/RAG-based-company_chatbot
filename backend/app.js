import dotenv from 'dotenv'
import {PDFLoader} from '@langchain/community/document_loaders/fs/pdf';
import {RecursiveCharacterTextSplitter} from '@langchain/textsplitters';
import {OllamaEmbeddings} from '@langchain/ollama';
import {PineconeStore} from '@langchain/pinecone';
import { Pinecone as PineconeClient } from '@pinecone-database/pinecone';
dotenv.config()
const embedding=new OllamaEmbeddings({
    model:'nomic-embed-text'
})

const pinecone=new PineconeClient({apiKey:process.env.PINECONE_API_KEY});
const pineconeIndex=pinecone.Index("company-chatbot-vector")
export const vectorStore=await PineconeStore.fromExistingIndex(embedding,{
    pineconeIndex,
    maxConcurrency:5
})
export async function indexThedocument(filepath){
    const loader=new PDFLoader(filepath,{splitPages:false})
    const doc=await loader.load()
   

    const textsplitters=new RecursiveCharacterTextSplitter({
        chunkSize:500,
        chunkOverlap:100,
    })

    const texts=await textsplitters.splitText(doc[0].pageContent)
    const documents=texts.map((chunk)=>{
        return{
            pageContent:chunk,
            metadata:doc[0].metadata

        }
    
        
    })
    await vectorStore.addDocuments(documents);

    

}