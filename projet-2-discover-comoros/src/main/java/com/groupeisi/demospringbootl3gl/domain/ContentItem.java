package com.groupeisi.demospringbootl3gl.domain;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.AttributeOverrides;
import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Élément éditorial générique : chiffre clé, plat, tradition, événement historique,
 * expérience, itinéraire, secteur économique, symbole national, média de galerie...
 * Le champ {@code kind} indique la section du site concernée.
 */
@Entity
@Table(name = "content_item")
public class ContentItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "kind")
    private String kind;

    @Column(name = "category")
    private String category;

    @Column(name = "sort_order")
    private int sortOrder;

    @Column(name = "image_key")
    private String imageKey;

    @Column(name = "image_credit")
    private String imageCredit;

    @Column(name = "extra")
    private String extra;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "title_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "title_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "title_ar"))})
    private LocalizedText title;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "subtitle_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "subtitle_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "subtitle_ar"))})
    private LocalizedText subtitle;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "body_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "body_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "body_ar"))})
    private LocalizedText body;

    protected ContentItem() {
        // requis par JPA
    }

    public Long getId() { return id; }
    public String getKind() { return kind; }
    public String getCategory() { return category; }
    public int getSortOrder() { return sortOrder; }
    public String getImageKey() { return imageKey; }
    public String getImageCredit() { return imageCredit; }
    public String getExtra() { return extra; }
    public LocalizedText getTitle() { return title; }
    public LocalizedText getSubtitle() { return subtitle; }
    public LocalizedText getBody() { return body; }
}
