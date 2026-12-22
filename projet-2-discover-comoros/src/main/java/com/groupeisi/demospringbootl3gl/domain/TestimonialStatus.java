package com.groupeisi.demospringbootl3gl.domain;

/** Cycle de modération d'un témoignage : rien n'est publié avant validation. */
public enum TestimonialStatus {
    PENDING, APPROVED, REJECTED
}
