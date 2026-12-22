package com.groupeisi.demospringbootl3gl.web;

import java.time.Duration;
import java.util.List;

import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.groupeisi.demospringbootl3gl.dto.ContentResponse;
import com.groupeisi.demospringbootl3gl.dto.IslandDto;
import com.groupeisi.demospringbootl3gl.dto.SearchHit;
import com.groupeisi.demospringbootl3gl.service.ContentService;
import com.groupeisi.demospringbootl3gl.service.SearchService;

/** API publique de lecture du contenu du site. */
@RestController
@RequestMapping("/api")
public class ContentController {

    private final ContentService content;
    private final SearchService search;

    public ContentController(ContentService content, SearchService search) {
        this.content = content;
        this.search = search;
    }

    @GetMapping("/content")
    public ResponseEntity<ContentResponse> content(@RequestParam(defaultValue = "fr") String lang) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(Duration.ofMinutes(5)).cachePublic())
                .body(content.get(lang));
    }

    @GetMapping("/islands/{slug}")
    public ResponseEntity<IslandDto> island(@PathVariable String slug, @RequestParam(defaultValue = "fr") String lang) {
        return content.island(slug, lang).map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @GetMapping("/search")
    public List<SearchHit> search(@RequestParam(defaultValue = "") String q,
                                  @RequestParam(defaultValue = "fr") String lang) {
        return search.search(q, lang);
    }
}
