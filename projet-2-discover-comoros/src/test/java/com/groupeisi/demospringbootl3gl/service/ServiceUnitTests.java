package com.groupeisi.demospringbootl3gl.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

import com.groupeisi.demospringbootl3gl.domain.LocalizedText;

/** Tests unitaires purs (sans Spring ni base de données). */
class ServiceUnitTests {

    @Test
    void langFallsBackToFrench() {
        assertEquals("fr", Lang.normalize(null));
        assertEquals("fr", Lang.normalize("de"));
        assertEquals("en", Lang.normalize("EN"));
        assertEquals("ar", Lang.normalize("ar-KM"));
    }

    @Test
    void localizedTextPicksLanguageAndFallsBack() {
        LocalizedText text = new LocalizedText("Bonjour", "Hello", "");
        assertEquals("Hello", text.get("en"));
        assertEquals("Bonjour", text.get("ar"));
        assertEquals("Bonjour", text.get(null));
    }

    @Test
    void searchFoldIgnoresCaseAndAccents() {
        assertEquals("moheli", SearchService.fold("Mohéli"));
        assertEquals("ecole", SearchService.fold("ÉCOLE"));
    }

    @Test
    void imageSnifferRecognisesRealImagesOnly() {
        byte[] png = {(byte) 0x89, 'P', 'N', 'G', 0x0D, 0x0A, 0x1A, 0x0A, 0, 0, 0, 0};
        byte[] jpeg = {(byte) 0xFF, (byte) 0xD8, (byte) 0xFF, (byte) 0xE0, 0, 0, 0, 0, 0, 0, 0, 0};
        byte[] gif = {'G', 'I', 'F', '8', '9', 'a', 0, 0, 0, 0, 0, 0};
        byte[] webp = {'R', 'I', 'F', 'F', 0, 0, 0, 0, 'W', 'E', 'B', 'P'};
        byte[] script = "<script>alert(1)</script>".getBytes();
        assertEquals("image/png", ImageSniffer.detect(png));
        assertEquals("image/jpeg", ImageSniffer.detect(jpeg));
        assertEquals("image/gif", ImageSniffer.detect(gif));
        assertEquals("image/webp", ImageSniffer.detect(webp));
        assertNull(ImageSniffer.detect(script));
        assertNull(ImageSniffer.detect(null));
    }

    @Test
    void rateLimiterBlocksAfterLimit() {
        RateLimiter limiter = new RateLimiter();
        assertTrue(limiter.tryAcquire("k", 2, 60_000));
        assertTrue(limiter.tryAcquire("k", 2, 60_000));
        assertFalse(limiter.tryAcquire("k", 2, 60_000));
        assertTrue(limiter.tryAcquire("autre", 2, 60_000));
    }

    @Test
    void cleanRemovesControlCharacters() {
        assertEquals("Salut", TestimonialService.clean("  Sal\u0000ut \u0007"));
        assertEquals("", TestimonialService.clean(null));
    }
}
