package com.groupeisi.demospringbootl3gl.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** Photo d'un témoignage, stockée à part pour ne pas alourdir les listes. */
@Entity
@Table(name = "testimonial_photo")
public class TestimonialPhoto {

    @Id
    @Column(name = "testimonial_id")
    private Long testimonialId;

    @Column(name = "content_type")
    private String contentType;

    @Column(name = "data")
    private byte[] data;

    protected TestimonialPhoto() {
        // requis par JPA
    }

    public TestimonialPhoto(Long testimonialId, String contentType, byte[] data) {
        this.testimonialId = testimonialId;
        this.contentType = contentType;
        this.data = data;
    }

    public Long getTestimonialId() { return testimonialId; }
    public String getContentType() { return contentType; }
    public byte[] getData() { return data; }
}
