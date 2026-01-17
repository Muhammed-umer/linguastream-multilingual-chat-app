import React, { useEffect, useRef } from 'react';
import { getAvatarColor } from '../../services/utils';

const MessageList = ({ publicChats, userData }) => {
    const messagesEndRef = useRef(null);
    useEffect(() => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }), [publicChats]);

    return (
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-50 flex flex-col gap-3">
            {publicChats.map((chat, index) => {
                const isSelf = chat.sender === userData.username;
                
                if (chat.type === "JOIN" || chat.type === "LEAVE") {
                    return (
                        <div className="flex justify-center my-2" key={index}>
                            <span className="px-3 py-1 bg-gray-200/60 backdrop-blur-sm text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                                {chat.sender} {chat.type === "JOIN" ? "joined" : "left"}
                            </span>
                        </div>
                    );
                }

                return (
                    <div className={`flex items-end max-w-[85%] sm:max-w-[75%] gap-2 ${isSelf ? "self-end flex-row-reverse" : "self-start"}`} key={index}>
                        
                        {!isSelf && (
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md shrink-0 ring-2 ring-white"
                                style={{ backgroundColor: getAvatarColor(chat.sender) }}>
                                {chat.sender[0].toUpperCase()}
                            </div>
                        )}

                        <div className={`flex flex-col ${isSelf ? "items-end" : "items-start"}`}>
                            {!isSelf && <span className="text-[10px] text-gray-400 mb-1 ml-1 font-medium">{chat.sender}</span>}
                            
                            <div className={`px-4 py-2.5 shadow-sm text-sm font-normal leading-relaxed break-words
                                ${isSelf 
                                    ? "bg-brand-600 text-white rounded-2xl rounded-tr-sm" 
                                    : "bg-white text-gray-800 border border-gray-100 rounded-2xl rounded-tl-sm"
                                }`}>
                                {chat.content}
                            </div>
                        </div>
                    </div>
                );
            })}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;