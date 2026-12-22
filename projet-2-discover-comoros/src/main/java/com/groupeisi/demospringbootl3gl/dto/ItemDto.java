package com.groupeisi.demospringbootl3gl.dto;

public record ItemDto(Long id, String kind, String category, String title, String subtitle, String body,
                      String imageKey, String imageCredit, String extra) {
}
