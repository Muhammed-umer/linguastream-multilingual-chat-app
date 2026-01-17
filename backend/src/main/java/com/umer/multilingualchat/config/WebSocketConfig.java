package com.umer.multilingualchat.config;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // 1. The "Door" for the frontend to connect
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*") // Allow connections from React (localhost:3000)
                .withSockJS(); // Enable fallback options if WebSocket fails
    }
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry){
        // 2. The "Mail Room" sorting prefixes
        registry.setApplicationDestinationPrefixes("/app"); // Messages sent FROM client TO server start with this
        registry.enableSimpleBroker("/topic"); // Messages sent FROM server TO client start with this
    }

}
