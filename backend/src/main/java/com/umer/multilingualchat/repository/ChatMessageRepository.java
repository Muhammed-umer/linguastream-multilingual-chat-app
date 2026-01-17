package com.umer.multilingualchat.repository;

import com.umer.multilingualchat.model.ChatMessage;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.*;

public interface ChatMessageRepository extends MongoRepository<ChatMessage, String> {
    List<ChatMessage> findByRoomKey(String roomKey);
}