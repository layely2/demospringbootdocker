package com.groupeisi.demospringbootl3gl.service;

import java.io.IOException;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.groupeisi.demospringbootl3gl.domain.Testimonial;
import com.groupeisi.demospringbootl3gl.domain.TestimonialPhoto;
import com.groupeisi.demospringbootl3gl.domain.TestimonialStatus;
import com.groupeisi.demospringbootl3gl.dto.AdminTestimonialDto;
import com.groupeisi.demospringbootl3gl.dto.TestimonialDto;
import com.groupeisi.demospringbootl3gl.repository.TestimonialPhotoRepository;
import com.groupeisi.demospringbootl3gl.repository.TestimonialRepository;
import com.groupeisi.demospringbootl3gl.web.ApiException;

/** Dépôt, modération et lecture des témoignages. Rien n'est public avant validation par un administrateur. */
@Service
public class TestimonialService {

    static final int MAX_NAME = 80;
    static final int MAX_ORIGIN = 80;
    static final int MIN_MESSAGE = 10;
    static final int MAX_MESSAGE = 1000;

    private final TestimonialRepository testimonials;
    private final TestimonialPhotoRepository photos;

    public TestimonialService(TestimonialRepository testimonials, TestimonialPhotoRepository photos) {
        this.testimonials = testimonials;
        this.photos = photos;
    }

    @Transactional
    public Testimonial submit(String name, String origin, String message, String lang, MultipartFile photo)
            throws IOException {
        String cleanName = clean(name);
        String cleanOrigin = clean(origin);
        String cleanMessage = clean(message);
        if (cleanName.isEmpty() || cleanName.length() > MAX_NAME) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "invalid_name");
        }
        if (cleanOrigin.length() > MAX_ORIGIN) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "invalid_origin");
        }
        if (cleanMessage.length() < MIN_MESSAGE || cleanMessage.length() > MAX_MESSAGE) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "invalid_message");
        }

        byte[] data = null;
        String contentType = null;
        if (photo != null && !photo.isEmpty()) {
            data = photo.getBytes();
            contentType = ImageSniffer.detect(data);
            if (contentType == null) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "invalid_photo");
            }
        }

        Testimonial saved = testimonials.save(new Testimonial(cleanName, cleanOrigin.isEmpty() ? null : cleanOrigin,
                cleanMessage, Lang.normalize(lang), data != null));
        if (data != null) {
            photos.save(new TestimonialPhoto(saved.getId(), contentType, data));
        }
        return saved;
    }

    @Transactional(readOnly = true)
    public List<TestimonialDto> approved() {
        return testimonials.findTop30ByStatusOrderByCreatedAtDesc(TestimonialStatus.APPROVED).stream()
                .map(t -> new TestimonialDto(t.getId(), t.getAuthorName(), t.getOrigin(), t.getMessage(),
                        t.isHasPhoto(), t.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE)))
                .toList();
    }

    /** La photo n'est servie que si le témoignage est approuvé. */
    @Transactional(readOnly = true)
    public Optional<TestimonialPhoto> approvedPhoto(long id) {
        return testimonials.findById(id)
                .filter(t -> t.getStatus() == TestimonialStatus.APPROVED && t.isHasPhoto())
                .flatMap(t -> photos.findById(t.getId()));
    }

    @Transactional(readOnly = true)
    public Optional<TestimonialPhoto> anyPhoto(long id) {
        return photos.findById(id);
    }

    @Transactional(readOnly = true)
    public List<AdminTestimonialDto> byStatus(TestimonialStatus status) {
        return testimonials.findAllByStatusOrderByCreatedAtDesc(status).stream()
                .map(t -> new AdminTestimonialDto(t.getId(), t.getAuthorName(), t.getOrigin(), t.getMessage(),
                        t.getLang(), t.getStatus().name(), t.isHasPhoto(),
                        t.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME)))
                .toList();
    }

    @Transactional
    public void moderate(long id, TestimonialStatus status) {
        Testimonial testimonial = testimonials.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "not_found"));
        testimonial.setStatus(status);
    }

    /** Supprime les caractères de contrôle et les espaces superflus. */
    static String clean(String value) {
        if (value == null) {
            return "";
        }
        return value.replaceAll("[\\p{Cntrl}&&[^\\n\\r\\t]]", "").strip();
    }
}
