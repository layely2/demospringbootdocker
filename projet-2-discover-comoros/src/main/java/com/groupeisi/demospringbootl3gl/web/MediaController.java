package com.groupeisi.demospringbootl3gl.web;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.groupeisi.demospringbootl3gl.service.MediaService;

/** Liste les médias réels disponibles (le fichier lui-même est servi sous /media/**). */
@RestController
@RequestMapping("/api/media")
public class MediaController {

    private final MediaService media;

    public MediaController(MediaService media) {
        this.media = media;
    }

    @GetMapping
    public Map<String, Map<String, String>> list() {
        return media.list();
    }
}
