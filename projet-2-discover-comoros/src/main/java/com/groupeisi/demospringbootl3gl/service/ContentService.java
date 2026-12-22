package com.groupeisi.demospringbootl3gl.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;

import com.groupeisi.demospringbootl3gl.domain.ContentItem;
import com.groupeisi.demospringbootl3gl.domain.Island;
import com.groupeisi.demospringbootl3gl.domain.Place;
import com.groupeisi.demospringbootl3gl.dto.ContentResponse;
import com.groupeisi.demospringbootl3gl.dto.IslandDto;
import com.groupeisi.demospringbootl3gl.dto.ItemDto;
import com.groupeisi.demospringbootl3gl.dto.PlaceDto;
import com.groupeisi.demospringbootl3gl.repository.ContentItemRepository;
import com.groupeisi.demospringbootl3gl.repository.IslandRepository;
import com.groupeisi.demospringbootl3gl.repository.PlaceRepository;

/**
 * Construit le contenu éditorial dans chaque langue. Le contenu ne change qu'avec une migration
 * de base de données : il est donc mis en cache pour la durée de vie de l'application.
 */
@Service
public class ContentService {

    private final IslandRepository islands;
    private final PlaceRepository places;
    private final ContentItemRepository items;
    private final Map<String, ContentResponse> cache = new ConcurrentHashMap<>();

    public ContentService(IslandRepository islands, PlaceRepository places, ContentItemRepository items) {
        this.islands = islands;
        this.places = places;
        this.items = items;
    }

    public ContentResponse get(String lang) {
        String code = Lang.normalize(lang);
        ContentResponse cached = cache.get(code);
        if (cached == null) {
            cached = build(code);
            cache.put(code, cached);
        }
        return cached;
    }

    public Optional<IslandDto> island(String slug, String lang) {
        return get(lang).islands().stream().filter(i -> i.slug().equals(slug)).findFirst();
    }

    private ContentResponse build(String lang) {
        Map<Long, List<PlaceDto>> placesByIsland = new LinkedHashMap<>();
        for (Place place : places.findAllByOrderByIslandIdAscSortOrderAsc()) {
            placesByIsland.computeIfAbsent(place.getIslandId(), k -> new ArrayList<>()).add(new PlaceDto(
                    place.getSlug(), place.getName().get(lang), place.getDescription().get(lang),
                    place.getCategory(), place.getLat(), place.getLng()));
        }

        List<IslandDto> islandDtos = new ArrayList<>();
        for (Island island : islands.findAllByOrderBySortOrderAsc()) {
            islandDtos.add(new IslandDto(
                    island.getSlug(), island.getName().get(lang), island.getNativeName(),
                    island.getTagline().get(lang), island.getSummary().get(lang),
                    island.getDescription().get(lang),
                    island.getNote() == null ? null : island.getNote().get(lang),
                    island.getLat(), island.getLng(), island.getImageKey(),
                    placesByIsland.getOrDefault(island.getId(), List.of())));
        }

        Map<String, List<ItemDto>> sections = new LinkedHashMap<>();
        for (ContentItem item : items.findAllByOrderByKindAscSortOrderAsc()) {
            sections.computeIfAbsent(item.getKind(), k -> new ArrayList<>()).add(new ItemDto(
                    item.getId(), item.getKind(), item.getCategory(),
                    item.getTitle().get(lang),
                    item.getSubtitle() == null ? null : item.getSubtitle().get(lang),
                    item.getBody() == null ? null : item.getBody().get(lang),
                    item.getImageKey(), item.getImageCredit(), item.getExtra()));
        }
        return new ContentResponse(lang, islandDtos, sections);
    }
}
