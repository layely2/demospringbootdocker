package com.groupeisi.demospringbootl3gl.dto;

public record AdminTestimonialDto(long id, String author, String origin, String message, String lang,
                                  String status, boolean hasPhoto, String createdAt) {
}
