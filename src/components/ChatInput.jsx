import { useState } from "react";
import { Chatbot } from "supersimpledev";
import './ChatInput.css';


function ChatInput({ chatMessages, setChatMessages }) {
            const [inputText, setInputText] = useState('');
            const [isLoading, setIsLoading] = useState(false);

            function saveInputText(event) {
                setInputText(event.target.value);
            }

            async function sendMessage() {
            // prevent empty sends or double sends
            if (isLoading || !inputText.trim()) return;

            const messageToSend = inputText;

            setInputText('');
            setIsLoading(true);

            const typingMessageId = crypto.randomUUID();

            // 1️⃣ Add user message + typing indicator
            const newChatMessages = [
                ...chatMessages,
            {
                message: messageToSend,
                sender: 'user',
                id: crypto.randomUUID()
            },
            {
                message: 'Chatbot is typing…',
                sender: 'robot',
                id: typingMessageId
            }
            ];

            setChatMessages(newChatMessages);
      
            // 2️⃣ Wait for chatbot response
            const response = await Chatbot.getResponseAsync(messageToSend);
 
            // 3️⃣ Replace typing message with real response
            setChatMessages(
            newChatMessages.map((msg) =>
                msg.id === typingMessageId
                  ? {
                    message: response,
                    sender: 'robot',
                    id: msg.id
                    }
                : msg
            )
            );

                setIsLoading(false);
            }

            return (
                <div className="chat-input-container">
                <input
                    placeholder="Send a message"
                    size="30"
                    className="chat-input"
                    onChange={saveInputText}
                    value={inputText}
                    disabled={isLoading}
                    onKeyDown={(e) => {
                    e.key === "Enter" && sendMessage();
                    e.key === "Escape" && setInputText('');
                    }}
                />

                <button
                    onClick={sendMessage}
                    className="send-button"
                    disabled={isLoading || !inputText.trim()}
                >
                    Send
                </button>
                </div>
            );
}
export default ChatInput;