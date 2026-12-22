package com.groupeisi.demospringbootl3gl.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/**
 * Texte disponible en français, anglais et arabe. Chaque entité qui l'embarque
 * précise les noms de colonnes avec {@code @AttributeOverrides}.
 */
@Embeddable
public class LocalizedText {

    @Column(name = "fr")
    private String fr;

    @Column(name = "en")
    private String en;

    @Column(name = "ar")
    private String ar;

    protected LocalizedText() {
        // requis par JPA
    }

    public LocalizedText(String fr, String en, String ar) {
        this.fr = fr;
        this.en = en;
        this.ar = ar;
    }

    /** Renvoie la version dans la langue demandée, ou le français à défaut. */
    public String get(String lang) {
        String value = switch (lang == null ? "fr" : lang) {
            case "en" -> en;
            case "ar" -> ar;
            default -> fr;
        };
        return (value == null || value.isBlank()) ? fr : value;
    }
}
