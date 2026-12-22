package com.groupeisi.demospringbootl3gl.domain;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Message reçu via le formulaire de contact. */
@Entity
@Table(name = "contact_message")
public class ContactMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "email")
    private String email;

    @Column(name = "subject")
    private String subject;

    @Column(name = "message")
    private String message;

    @Column(name = "lang")
    private String lang;

    @Column(name = "handled")
    private boolean handled;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    protected ContactMessage() {
        // requis par JPA
    }

    public ContactMessage(String name, String email, String subject, String message, String lang) {
        this.name = name;
        this.email = email;
        this.subject = subject;
        this.message = message;
        this.lang = lang;
        this.handled = false;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getSubject() { return subject; }
    public String getMessage() { return message; }
    public String getLang() { return lang; }
    public boolean isHandled() { return handled; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setHandled(boolean handled) { this.handled = handled; }
}
