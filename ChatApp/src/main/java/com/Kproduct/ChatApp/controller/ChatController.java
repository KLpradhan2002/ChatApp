package com.Kproduct.ChatApp.controller;

import com.Kproduct.ChatApp.model.ChatMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.messaging.handler.annotation.*;
import com.Kproduct.ChatApp.entity.Message;
import com.Kproduct.ChatApp.repository.MessageRepository;


@Controller
public class ChatController {

    @Autowired
    private MessageRepository messageRepository;

    @MessageMapping("/sendMessage")
    @SendTo("/topic/messages")
    public ChatMessage sendMessage(@Payload ChatMessage message) {
        System.out.println(message.getSender() + ": " + message.getContent());

        String time = java.time.LocalTime.now()
                .format(java.time.format.DateTimeFormatter.ofPattern("hh:mm a"));

        message.setTime(time);



            Message msg = new Message();
            msg.setSender(message.getSender());
            msg.setContent(message.getContent());
            msg.setTimestamp(java.time.LocalDateTime.now());

            messageRepository.save(msg);
        System.out.println("Saved to DB: " + msg.getContent());


        if (message.getType() == ChatMessage.MessageType.JOIN) {
            message.setContent(message.getSender() + " joined the chat");
        }else if(message.getType() == ChatMessage.MessageType.LEAVE){
            message.setContent(message.getSender() + " left the chat");
        }
        return message;
    }
    @MessageMapping("/addUser")
    @SendTo("/topic/messages")
    public ChatMessage addUser(ChatMessage message) {
        message.setContent(message.getSender() + " joined!");
        return message;
    }
}