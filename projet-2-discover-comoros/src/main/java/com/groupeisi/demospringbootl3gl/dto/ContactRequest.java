package com.groupeisi.demospringbootl3gl.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Corps du formulaire de contact. {@code website} est un piège à robots : il doit rester vide. */
public record ContactRequest(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 160) String email,
        @NotBlank @Size(max = 160) String subject,
        @NotBlank @Size(min = 10, max = 4000) String message,
        @Size(max = 5) String lang,
        @Size(max = 200) String website) {
}
