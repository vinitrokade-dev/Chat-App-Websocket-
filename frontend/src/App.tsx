import { useEffect, useRef, useState } from 'react'

type ChatMessage = {
  type: "client" | "server"
  message: string
}

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:8000')
    wsRef.current = socket

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setMessages(prev => [...prev, { type: "server", message: data.message }])
    }

    return () => socket.close()
  }, [])

  const sendMessage = () => {
    if (!wsRef.current || !input.trim()) return

    wsRef.current.send(JSON.stringify({
      type: "chat",
      payload: { message: input }
    }))

    setMessages(prev => [...prev, { type: "client", message: input }])
    setInput('')
  }

  return (
    <div className="h-screen bg-red-200 flex flex-col">
      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-2 max-w-xs rounded ${
              msg.type === "client"
                ? "ml-auto bg-blue-600 text-white"
                : "mr-auto bg-white"
            }`}
          >
            {msg.message}
          </div>
        ))}
      </div>

      <div className="w-full bg-white p-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 border border-gray-400 rounded"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default App
