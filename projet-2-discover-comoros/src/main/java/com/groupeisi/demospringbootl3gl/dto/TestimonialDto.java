package com.groupeisi.demospringbootl3gl.dto;

public record TestimonialDto(long id, String author, String origin, String message, boolean hasPhoto, String createdAt) {
}
