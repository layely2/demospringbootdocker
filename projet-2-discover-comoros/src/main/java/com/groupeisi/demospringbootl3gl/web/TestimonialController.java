package com.groupeisi.demospringbootl3gl.web;

import java.io.IOException;
import java.time.Duration;
import java.util.List;
import java.util.Map;

import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.groupeisi.demospringbootl3gl.dto.TestimonialDto;
import com.groupeisi.demospringbootl3gl.service.RateLimiter;
import com.groupeisi.demospringbootl3gl.service.TestimonialService;

import jakarta.servlet.http.HttpServletRequest;

/** Témoignages de la communauté : consultation des témoignages validés et dépôt de nouveaux. */
@RestController
@RequestMapping("/api/testimonials")
public class TestimonialController {

    private static final int MAX_PER_WINDOW = 10;
    private static final long WINDOW_MILLIS = 10 * 60 * 1000L;

    private final TestimonialService testimonials;
    private final RateLimiter rateLimiter;

    public TestimonialController(TestimonialService testimonials, RateLimiter rateLimiter) {
        this.testimonials = testimonials;
        this.rateLimiter = rateLimiter;
    }

    @GetMapping
    public List<TestimonialDto> list() {
        return testimonials.approved();
    }

    @GetMapping("/{id}/photo")
    public ResponseEntity<byte[]> photo(@PathVariable long id) {
        return testimonials.approvedPhoto(id)
                .map(photo -> ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(photo.getContentType()))
                        .header("X-Content-Type-Options", "nosniff")
                        .cacheControl(CacheControl.maxAge(Duration.ofDays(1)).cachePublic())
                        .body(photo.getData()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> submit(
            @RequestParam(defaultValue = "") String name,
            @RequestParam(defaultValue = "") String origin,
            @RequestParam(defaultValue = "") String message,
            @RequestParam(defaultValue = "fr") String lang,
            @RequestParam(defaultValue = "") String website,
            @RequestParam(required = false) MultipartFile photo,
            HttpServletRequest http) throws IOException {

        if (!rateLimiter.tryAcquire("testimonial:" + http.getRemoteAddr(), MAX_PER_WINDOW, WINDOW_MILLIS)) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "rate_limited");
        }
        // Piège à robots : champ caché rempli = on fait semblant d'accepter.
        if (website.isBlank()) {
            testimonials.submit(name, origin, message, lang, photo);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("status", "pending"));
    }
}
