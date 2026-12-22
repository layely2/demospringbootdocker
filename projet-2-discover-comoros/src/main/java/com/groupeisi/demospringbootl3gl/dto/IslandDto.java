package com.groupeisi.demospringbootl3gl.dto;

import java.util.List;

public record IslandDto(String slug, String name, String nativeName, String tagline, String summary,
                        String description, String note, double lat, double lng, String imageKey,
                        List<PlaceDto> places) {
}
