package com.groupeisi.demospringbootl3gl.web;

import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.groupeisi.demospringbootl3gl.domain.TestimonialStatus;
import com.groupeisi.demospringbootl3gl.dto.AdminMessageDto;
import com.groupeisi.demospringbootl3gl.dto.AdminTestimonialDto;
import com.groupeisi.demospringbootl3gl.service.ContactService;
import com.groupeisi.demospringbootl3gl.service.TestimonialService;

/** Modération. Toutes les routes exigent le rôle ADMIN (voir SecurityConfig). */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final TestimonialService testimonials;
    private final ContactService contacts;

    public AdminController(TestimonialService testimonials, ContactService contacts) {
        this.testimonials = testimonials;
        this.contacts = contacts;
    }

    @GetMapping("/testimonials")
    public List<AdminTestimonialDto> testimonials(@RequestParam(defaultValue = "PENDING") String status) {
        return testimonials.byStatus(parse(status));
    }

    @GetMapping("/testimonials/{id}/photo")
    public ResponseEntity<byte[]> photo(@PathVariable long id) {
        return testimonials.anyPhoto(id)
                .map(photo -> ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(photo.getContentType()))
                        .header("X-Content-Type-Options", "nosniff")
                        .body(photo.getData()))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping("/testimonials/{id}/approve")
    public Map<String, String> approve(@PathVariable long id) {
        testimonials.moderate(id, TestimonialStatus.APPROVED);
        return Map.of("status", "APPROVED");
    }

    @PostMapping("/testimonials/{id}/reject")
    public Map<String, String> reject(@PathVariable long id) {
        testimonials.moderate(id, TestimonialStatus.REJECTED);
        return Map.of("status", "REJECTED");
    }

    @GetMapping("/messages")
    public List<AdminMessageDto> messages() {
        return contacts.all();
    }

    @PostMapping("/messages/{id}/handled")
    public Map<String, String> handled(@PathVariable long id) {
        contacts.markHandled(id);
        return Map.of("status", "handled");
    }

    private static TestimonialStatus parse(String value) {
        try {
            return TestimonialStatus.valueOf(value.toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException e) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "invalid_status");
        }
    }
}
