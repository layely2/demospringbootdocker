package com.groupeisi.demospringbootl3gl.service;

import java.util.Locale;
import java.util.Set;

/** Langues prises en charge par le site. */
public final class Lang {

    public static final String DEFAULT = "fr";
    private static final Set<String> SUPPORTED = Set.of("fr", "en", "ar");

    private Lang() {
    }

    /** Normalise un code de langue ({@code "EN"}, {@code "en-US"}...) ; le français est la valeur par défaut. */
    public static String normalize(String value) {
        if (value == null) {
            return DEFAULT;
        }
        String code = value.strip().toLowerCase(Locale.ROOT);
        int dash = code.indexOf('-');
        if (dash > 0) {
            code = code.substring(0, dash);
        }
        return SUPPORTED.contains(code) ? code : DEFAULT;
    }
}
