package com.groupeisi.demospringbootl3gl.service;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.groupeisi.demospringbootl3gl.dto.ContentResponse;
import com.groupeisi.demospringbootl3gl.dto.IslandDto;
import com.groupeisi.demospringbootl3gl.dto.ItemDto;
import com.groupeisi.demospringbootl3gl.dto.PlaceDto;
import com.groupeisi.demospringbootl3gl.dto.SearchHit;

/** Recherche plein texte (insensible à la casse et aux accents) dans le contenu d'une langue. */
@Service
public class SearchService {

    private static final int MAX_RESULTS = 20;
    private static final int MIN_QUERY = 2;

    /** Ancre de la page associée à chaque type de contenu. */
    private static final Map<String, String> SECTION_BY_KIND = Map.ofEntries(
            Map.entry("fact", "bienvenue"), Map.entry("gallery", "merveilles"), Map.entry("media", "galerie"),
            Map.entry("culture", "culture"), Map.entry("dish", "gastronomie"), Map.entry("history", "histoire"),
            Map.entry("heritage", "histoire"), Map.entry("figure", "histoire"), Map.entry("experience", "tourisme"),
            Map.entry("itinerary", "tourisme"), Map.entry("economy", "economie"), Map.entry("invest", "economie"),
            Map.entry("symbol", "identite"));

    private final ContentService content;

    public SearchService(ContentService content) {
        this.content = content;
    }

    public List<SearchHit> search(String query, String lang) {
        String needle = fold(query == null ? "" : query.strip());
        if (needle.length() < MIN_QUERY) {
            return List.of();
        }
        ContentResponse data = content.get(lang);
        List<SearchHit> hits = new ArrayList<>();

        for (IslandDto island : data.islands()) {
            if (matches(needle, island.name(), island.nativeName(), island.tagline(), island.summary(), island.description())) {
                hits.add(new SearchHit("island", island.name(), island.tagline(), "iles", island.slug()));
            }
            for (PlaceDto place : island.places()) {
                if (matches(needle, place.name(), place.description())) {
                    hits.add(new SearchHit("place", place.name(), place.description(), "iles", island.slug()));
                }
            }
        }
        for (Map.Entry<String, List<ItemDto>> section : data.sections().entrySet()) {
            String anchor = SECTION_BY_KIND.get(section.getKey());
            if (anchor == null) {
                continue;
            }
            for (ItemDto item : section.getValue()) {
                if (matches(needle, item.title(), item.subtitle(), item.body())) {
                    String snippet = item.body() != null ? item.body() : item.subtitle();
                    hits.add(new SearchHit(item.kind(), item.title(), shorten(snippet), anchor, null));
                }
            }
        }
        return hits.size() > MAX_RESULTS ? hits.subList(0, MAX_RESULTS) : hits;
    }

    private static boolean matches(String needle, String... fields) {
        for (String field : fields) {
            if (field != null && fold(field).contains(needle)) {
                return true;
            }
        }
        return false;
    }

    private static String shorten(String text) {
        if (text == null) {
            return "";
        }
        return text.length() <= 140 ? text : text.substring(0, 137) + "...";
    }

    /** Minuscules et suppression des accents pour comparer « Mohéli » et « moheli ». */
    static String fold(String text) {
        String decomposed = Normalizer.normalize(text, Normalizer.Form.NFD);
        return decomposed.replaceAll("\\p{M}+", "").toLowerCase(Locale.ROOT);
    }
}
