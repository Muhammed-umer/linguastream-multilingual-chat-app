import React, { useState, useRef, useEffect } from 'react';
import { Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { translateText } from '../../services/api';
import RegisterView from './RegisterView';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

var stompClient = null;

const ChatContainer = () => {
    // ... (Keep all your existing State and Logic as is) ...
    // ... (Copy userData, handleInputChange, registerUser, etc. from your old file) ...
    // ... (This part doesn't change, only the return statement changes) ...
    
    // [PASTE YOUR EXISTING LOGIC HERE] 
    
    const [userData, setUserData] = useState({
        username: '',
        roomKey: '',
        connected: false,
        message: ''
    });
    const [publicChats, setPublicChats] = useState([]);
    const [targetLang, setTargetLang] = useState('en');
    const languageRef = useRef('en');

    useEffect(() => { languageRef.current = targetLang; }, [targetLang]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setUserData({ ...userData, [name]: value });
    }
    const handleMessage = (event) => { setUserData({ ...userData, message: event.target.value }); }

    const registerUser = () => {
        if(!userData.username.trim() || !userData.roomKey.trim()) return;
        let Sock = new SockJS('http://localhost:8081/ws');
        stompClient = Stomp.over(Sock);
        stompClient.debug = () => {};
        stompClient.connect({}, onConnected, onError);
    }

    const onConnected = () => {
        setUserData({ ...userData, connected: true });
        stompClient.subscribe('/topic/room/' + userData.roomKey, onMessageReceived);
        userJoin();
        fetchHistory();
    }
    
    // ... (Keep fetchHistory, userJoin, onError, disconnectUser, onMessageReceived, sendValue, handleKeyPress) ...
    const fetchHistory = async () => {
        try {
            const response = await fetch(`http://localhost:8081/history/${userData.roomKey}`);
            const data = await response.json();
            setPublicChats(data); 
        } catch (error) { console.error(error); }
    }
    const userJoin = () => {
        if(stompClient) stompClient.send("/app/chat.addUser", {}, JSON.stringify({ sender: userData.username, roomKey: userData.roomKey, type: "JOIN" }));
    }
    const onError = () => { setUserData({ ...userData, connected: false }); }
    const disconnectUser = () => {
        if (stompClient) {
            stompClient.send("/app/chat.sendMessage", {}, JSON.stringify({ sender: userData.username, roomKey: userData.roomKey, type: "LEAVE" }));
            stompClient.disconnect();
        }
        setUserData({ ...userData, connected: false, username: '', roomKey: '', message: '' });
        setPublicChats([]);
    }
    const onMessageReceived = async (payload) => {
        var payloadData = JSON.parse(payload.body);
        if (payloadData.type === 'CHAT' && payloadData.sender !== userData.username) {
            payloadData.content = await translateText(payloadData.content, languageRef.current);
        }
        setPublicChats(prevChats => [...prevChats, payloadData]);
    }
    const sendValue = () => {
        if (stompClient && userData.message.trim() !== "") {
            stompClient.send("/app/chat.sendMessage", {}, JSON.stringify({ sender: userData.username, roomKey: userData.roomKey, content: userData.message, type: "CHAT" }));
            setUserData({ ...userData, message: "" });
        }
    }
    const handleKeyPress = (e) => { if(e.key === 'Enter') sendValue(); }


    // --- NEW RENDER UI ---
    if (!userData.connected) {
        return (
            <RegisterView 
                userData={userData} 
                handleInputChange={handleInputChange} 
                registerUser={registerUser} 
            />
        );
    }

    return (
        // BACKGROUND: Subtle Gradient Mesh
        <div className="h-[100dvh] w-full bg-gradient-to-br from-slate-50 to-brand-50 flex items-center justify-center">
            
            {/* CARD: Full screen on mobile (rounded-none), Card on Desktop (rounded-2xl) */}
            <div className="w-full h-full sm:h-[90vh] sm:max-w-[480px] md:max-w-[600px] lg:max-w-[900px] 
                          bg-white shadow-2xl sm:rounded-2xl overflow-hidden flex flex-col relative">
                
                {/* Header at Top */}
                <ChatHeader
                    targetLang={targetLang}
                    setTargetLang={setTargetLang}
                    disconnectUser={disconnectUser}
                    roomKey={userData.roomKey} 
                />

                {/* Messages take remaining space */}
                <MessageList
                    publicChats={publicChats}
                    userData={userData}
                />

                {/* Input fixed at bottom */}
                <MessageInput
                    userData={userData}
                    handleMessage={handleMessage}
                    sendValue={sendValue}
                    handleKeyPress={handleKeyPress}
                />
            </div>
        </div>
    )
}

export default ChatContainer;