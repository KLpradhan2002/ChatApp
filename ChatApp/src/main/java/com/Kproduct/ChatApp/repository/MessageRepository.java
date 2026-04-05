package com.Kproduct.ChatApp.repository;

import com.Kproduct.ChatApp.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<Message, Long> {
}