package com.groupeisi.demospringbootl3gl.dto;

public record AdminMessageDto(long id, String name, String email, String subject, String message, String lang,
                              boolean handled, String createdAt) {
}
