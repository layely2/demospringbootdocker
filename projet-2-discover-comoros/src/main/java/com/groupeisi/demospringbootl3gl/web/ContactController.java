package com.groupeisi.demospringbootl3gl.web;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.groupeisi.demospringbootl3gl.dto.ContactRequest;
import com.groupeisi.demospringbootl3gl.service.ContactService;
import com.groupeisi.demospringbootl3gl.service.RateLimiter;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private static final int MAX_PER_WINDOW = 10;
    private static final long WINDOW_MILLIS = 10 * 60 * 1000L;

    private final ContactService contacts;
    private final RateLimiter rateLimiter;

    public ContactController(ContactService contacts, RateLimiter rateLimiter) {
        this.contacts = contacts;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> send(@Valid @RequestBody ContactRequest request,
                                                    HttpServletRequest http) {
        if (!rateLimiter.tryAcquire("contact:" + http.getRemoteAddr(), MAX_PER_WINDOW, WINDOW_MILLIS)) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "rate_limited");
        }
        // Piège à robots : un champ caché rempli signale un script. On répond « succès » sans rien enregistrer.
        if (request.website() == null || request.website().isBlank()) {
            contacts.save(request);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("status", "received"));
    }
}
