import React from 'react';

const MessageInput = ({ userData, handleMessage, sendValue, handleKeyPress }) => {
    return (
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center gap-3">
            <input
                type="text"
                className="flex-1 p-3 bg-white border border-gray-300 rounded-full outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-gray-700 placeholder-gray-400"
                placeholder="Type a message..."
                value={userData.message}
                onChange={handleMessage}
                onKeyDown={handleKeyPress}
            />
            <button
                type="button"
                className="w-12 h-12 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-md active:scale-95"
                onClick={sendValue}
            >
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-1">
                  <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
            </button>
        </div>
    );
};

export default MessageInput;