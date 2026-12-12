import { useState } from 'react'

import './App.css'

function App() {
  const[message,setmessage]=useState("");
  const[messages,setmessages]=useState([]);
 async function handleAsk() {
    if (!message.trim()) return;

    const userMessage = message;

    setmessages(prev => [...prev, userMessage]);
    setmessage("");

    try {
        const response = await fetch("http://localhost:5000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        setmessages(prev => [...prev, data.message]);

    } catch (error) {
        console.error("Chat error:", error);

        setmessages(prev => [
            ...prev,
            "Sorry, something went wrong: " + error.message
        ]);
    }
}
  const handle=(e)=>{
    if(e.key=='Enter'){
      e.preventDefault();
      handleAsk();
    }
  }

  return (
   <div className='bg-neutral-900 h-screen text-white overflow-x-hidden'>
    <div className='container mx-auto max-w-3xl mt-20'>
     
     
      <div className='my-6 bg-neutral-800 p-2 rounded-2xl mr-auto max-w-fit'>Hi,How can I assist you?</div>
      {messages.map((msg,index)=>(<div className='my-6 bg-neutral-800 p-2 rounded-2xl ml-auto max-w-fit'>{msg}</div>))}
    </div>
     

    <div className='bg-neutral-800 max-w-3xl mx-auto rounded-2xl inset-x-0 fixed bottom-0 mb-5'>
      <textarea className='w-full mt-2 ml-4 resize-none outline-0' placeholder='Ask me anything' value={message} onChange={(e)=>
        setmessage(e.target.value) } onKeyDown={handle}></textarea>
      <div className='flex justify-end '>
        <button className='bg-white text-black p-2 rounded-full font-bold mr-3 mb-3' onClick={handleAsk}>Ask</button>
      </div>
    </div>

   </div>
  )
}

export default App

