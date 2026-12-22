package com.groupeisi.demospringbootl3gl.dto;

import java.util.List;
import java.util.Map;

/** Contenu complet du site dans une langue : îles et sections éditoriales regroupées par type. */
public record ContentResponse(String lang, List<IslandDto> islands, Map<String, List<ItemDto>> sections) {
}
