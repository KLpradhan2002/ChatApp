package com.Kproduct.ChatApp.model;

    public class ChatMessage {

            private String sender;
            private String content;
            private MessageType type;
            private String time;

        // ENUM
        public enum MessageType {
            CHAT,
            JOIN,
            LEAVE
        }

        public String getSender() {
            return sender;
        }

        public void setSender(String sender) {
            this.sender = sender;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }
        public MessageType getType() {
            return type;
        }

        public void setType(MessageType type) {
            this.type = type;
        }

        public String getTime() {
            return time;
        }

        public void setTime(String time) {
            this.time = time;
        }
    }

