package com.groupeisi.demospringbootl3gl.domain;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Témoignage envoyé par un visiteur, un Comorien ou un membre de la diaspora. */
@Entity
@Table(name = "testimonial")
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "author_name")
    private String authorName;

    @Column(name = "origin")
    private String origin;

    @Column(name = "message")
    private String message;

    @Column(name = "lang")
    private String lang;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private TestimonialStatus status;

    @Column(name = "has_photo")
    private boolean hasPhoto;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    protected Testimonial() {
        // requis par JPA
    }

    public Testimonial(String authorName, String origin, String message, String lang, boolean hasPhoto) {
        this.authorName = authorName;
        this.origin = origin;
        this.message = message;
        this.lang = lang;
        this.hasPhoto = hasPhoto;
        this.status = TestimonialStatus.PENDING;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getAuthorName() { return authorName; }
    public String getOrigin() { return origin; }
    public String getMessage() { return message; }
    public String getLang() { return lang; }
    public TestimonialStatus getStatus() { return status; }
    public boolean isHasPhoto() { return hasPhoto; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setStatus(TestimonialStatus status) { this.status = status; }
}
