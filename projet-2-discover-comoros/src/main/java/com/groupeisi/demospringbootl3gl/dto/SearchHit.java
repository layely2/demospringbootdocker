package com.groupeisi.demospringbootl3gl.dto;

/** Résultat de recherche : {@code section} est l'ancre de la page, {@code ref} un identifiant optionnel (île). */
public record SearchHit(String type, String title, String snippet, String section, String ref) {
}
