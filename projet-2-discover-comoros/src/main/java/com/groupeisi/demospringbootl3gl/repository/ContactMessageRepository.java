package com.groupeisi.demospringbootl3gl.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.groupeisi.demospringbootl3gl.domain.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {

    List<ContactMessage> findAllByOrderByCreatedAtDesc();
}
