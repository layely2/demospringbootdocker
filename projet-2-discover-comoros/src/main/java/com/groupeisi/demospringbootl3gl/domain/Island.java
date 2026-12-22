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

/** Une des quatre îles de l'archipel. */
@Entity
@Table(name = "island")
public class Island {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "slug")
    private String slug;

    @Column(name = "sort_order")
    private int sortOrder;

    @Column(name = "native_name")
    private String nativeName;

    @Column(name = "lat")
    private double lat;

    @Column(name = "lng")
    private double lng;

    @Column(name = "image_key")
    private String imageKey;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "name_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "name_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "name_ar"))})
    private LocalizedText name;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "tagline_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "tagline_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "tagline_ar"))})
    private LocalizedText tagline;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "summary_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "summary_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "summary_ar"))})
    private LocalizedText summary;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "description_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "description_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "description_ar"))})
    private LocalizedText description;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "note_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "note_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "note_ar"))})
    private LocalizedText note;

    protected Island() {
        // requis par JPA
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public int getSortOrder() { return sortOrder; }
    public String getNativeName() { return nativeName; }
    public double getLat() { return lat; }
    public double getLng() { return lng; }
    public String getImageKey() { return imageKey; }
    public LocalizedText getName() { return name; }
    public LocalizedText getTagline() { return tagline; }
    public LocalizedText getSummary() { return summary; }
    public LocalizedText getDescription() { return description; }
    /** Peut être {@code null} : seule Mayotte porte une note de statut. */
    public LocalizedText getNote() { return note; }
}
