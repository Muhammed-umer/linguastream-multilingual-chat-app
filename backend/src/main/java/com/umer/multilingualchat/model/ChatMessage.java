package com.umer.multilingualchat.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime; // <--- ERROR FIX: Import this

@Document(collection = "messages")
public class ChatMessage {

    @Id
    private String id;
    private String content;
    private String sender;
    private MessageType type;

    // 👇 THIS WAS MISSING
    private String roomKey;

    // 👇 THIS WAS MISSING (Fixes the red error)
    private LocalDateTime timestamp;

    public enum MessageType { CHAT, JOIN, LEAVE }

    // --- Getters and Setters ---

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getSender() { return sender; }
    public void setSender(String sender) { this.sender = sender; }

    public MessageType getType() { return type; }
    public void setType(MessageType type) { this.type = type; }

    public String getRoomKey() { return roomKey; }
    public void setRoomKey(String roomKey) { this.roomKey = roomKey; }

    // 👇 ADD THESE TO FIX THE RED ERROR
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}