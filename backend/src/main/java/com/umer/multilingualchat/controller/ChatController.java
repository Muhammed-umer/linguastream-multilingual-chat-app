// backend/src/main/java/.../controller/ChatController.java
package com.umer.multilingualchat.controller;

import com.umer.multilingualchat.model.ChatMessage;
import com.umer.multilingualchat.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate; // 👇 IMPORT THIS
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import java.time.LocalDateTime;
import java.util.List;

@Controller
public class ChatController {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate; // 👇 Inject the Messenger

    // 1. Handle Sending Messages
    @MessageMapping("/chat.sendMessage")
    public void sendMessage(@Payload ChatMessage chatMessage) {
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessageRepository.save(chatMessage);

        // 👇 Dynamic Routing: Send ONLY to the specific room topic
        messagingTemplate.convertAndSend("/topic/room/" + chatMessage.getRoomKey(), chatMessage);
    }

    // 2. Handle Joining
    @MessageMapping("/chat.addUser")
    public void addUser(@Payload ChatMessage chatMessage, SimpMessageHeaderAccessor headerAccessor) {

        // Store username AND roomKey in the session
        headerAccessor.getSessionAttributes().put("username", chatMessage.getSender());
        headerAccessor.getSessionAttributes().put("roomKey", chatMessage.getRoomKey());

        // Notify the room that someone joined
        messagingTemplate.convertAndSend("/topic/room/" + chatMessage.getRoomKey(), chatMessage);
    }

    @GetMapping("/history/{roomKey}")
    @ResponseBody // Needed because this class is @Controller, not @RestController
    @CrossOrigin(origins = "http://localhost:5173") // Allow your React Frontend
    public List<ChatMessage> getChatHistory(@PathVariable String roomKey) {
        return chatMessageRepository.findByRoomKey(roomKey);
    }

}