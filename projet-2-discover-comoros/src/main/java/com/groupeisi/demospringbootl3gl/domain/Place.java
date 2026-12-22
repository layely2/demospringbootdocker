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

/** Lieu incontournable d'une île, affiché dans la fenêtre de détail et sur la carte. */
@Entity
@Table(name = "place")
public class Place {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "island_id")
    private Long islandId;

    @Column(name = "slug")
    private String slug;

    @Column(name = "sort_order")
    private int sortOrder;

    @Column(name = "category")
    private String category;

    @Column(name = "lat")
    private double lat;

    @Column(name = "lng")
    private double lng;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "name_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "name_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "name_ar"))})
    private LocalizedText name;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "fr", column = @Column(name = "description_fr")),
            @AttributeOverride(name = "en", column = @Column(name = "description_en")),
            @AttributeOverride(name = "ar", column = @Column(name = "description_ar"))})
    private LocalizedText description;

    protected Place() {
        // requis par JPA
    }

    public Long getId() { return id; }
    public Long getIslandId() { return islandId; }
    public String getSlug() { return slug; }
    public int getSortOrder() { return sortOrder; }
    public String getCategory() { return category; }
    public double getLat() { return lat; }
    public double getLng() { return lng; }
    public LocalizedText getName() { return name; }
    public LocalizedText getDescription() { return description; }
}
