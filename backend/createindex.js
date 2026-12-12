import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from "dotenv";

dotenv.config();

const pinecone = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

async function createIndex() {
    await pinecone.createIndex({
        name: "company-chatbot-vector",
        dimension: 768,
        metric: "cosine",
        spec: {
            serverless: {
                cloud: "aws",
                region: "us-east-1"
            }
        }
    });

    console.log("Vector index created successfully!");
}

createIndex().catch(console.error);