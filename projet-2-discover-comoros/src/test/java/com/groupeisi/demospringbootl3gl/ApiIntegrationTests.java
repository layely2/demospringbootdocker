package com.groupeisi.demospringbootl3gl;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Tests de bout en bout : vrai serveur HTTP, vraie base (H2 en mode PostgreSQL), vraies migrations Flyway.
 * Un compte administrateur est activé pour tester la modération.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = {"app.admin.username=admin", "app.admin.password=test-secret"})
class ApiIntegrationTests {

    private static final String ADMIN = "Basic "
            + Base64.getEncoder().encodeToString("admin:test-secret".getBytes(StandardCharsets.UTF_8));

    @Value("${local.server.port}")
    private int port;

    private final HttpClient client = HttpClient.newHttpClient();

    private HttpResponse<String> send(HttpRequest.Builder builder) throws Exception {
        return client.send(builder.build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
    }

    private HttpRequest.Builder req(String path) {
        return HttpRequest.newBuilder(URI.create("http://localhost:" + port + path));
    }

    private HttpResponse<String> get(String path) throws Exception {
        return send(req(path).GET());
    }

    private HttpResponse<String> postJson(String path, String json) throws Exception {
        return send(req(path).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json, StandardCharsets.UTF_8)));
    }

    @Test
    void homePageIsTheNewSiteWithNoTraceOfTheOldOne() throws Exception {
        HttpResponse<String> home = get("/");
        assertEquals(200, home.statusCode());
        assertTrue(home.body().contains("Discover Comoros"));
        assertFalse(home.body().contains("Aucun étudiant"));
        assertEquals(404, get("/hello").statusCode());
    }

    @Test
    void contentIsServedInThreeLanguagesFromTheDatabase() throws Exception {
        HttpResponse<String> fr = get("/api/content?lang=fr");
        assertEquals(200, fr.statusCode());
        assertTrue(fr.body().contains("Grande Comore"));
        assertTrue(fr.body().contains("\"sections\""));
        assertTrue(get("/api/content?lang=en").body().contains("The island of the volcano"));
        assertTrue(get("/api/content?lang=ar").body().contains("القمر الكبرى"));
        assertTrue(get("/api/content?lang=xx").body().contains("\"lang\":\"fr\""));
    }

    @Test
    void mayotteStatusNoteIsPresentAndNeutral() throws Exception {
        String body = get("/api/content?lang=fr").body();
        assertTrue(body.contains("administrée par la France"));
        assertTrue(body.contains("revendique"));
    }

    @Test
    void searchIgnoresAccents() throws Exception {
        HttpResponse<String> r = get("/api/search?q=moheli&lang=fr");
        assertEquals(200, r.statusCode());
        assertTrue(r.body().contains("Mohéli"));
        assertEquals("[]", get("/api/search?q=a&lang=fr").body());
    }

    @Test
    void contactFormValidatesAndStores() throws Exception {
        String ok = "{\"name\":\"Test\",\"email\":\"test@example.com\",\"subject\":\"Bonjour\","
                + "\"message\":\"Un message de test suffisamment long.\",\"lang\":\"fr\",\"website\":\"\"}";
        assertEquals(201, postJson("/api/contact", ok).statusCode());
        String bad = ok.replace("test@example.com", "pas-un-email");
        HttpResponse<String> r = postJson("/api/contact", bad);
        assertEquals(400, r.statusCode());
        assertTrue(r.body().contains("validation"));
        HttpResponse<String> list = send(req("/api/admin/messages").header("Authorization", ADMIN).GET());
        assertEquals(200, list.statusCode());
        assertTrue(list.body().contains("test@example.com"));
    }

    @Test
    void testimonialsAreModeratedBeforePublication() throws Exception {
        String boundary = "----dc" + System.nanoTime();
        String body = part(boundary, "name", "Amina") + part(boundary, "origin", "Moroni")
                + part(boundary, "message", "Un séjour inoubliable, merci pour votre accueil.")
                + part(boundary, "lang", "fr") + "--" + boundary + "--\r\n";
        HttpResponse<String> created = send(req("/api/testimonials")
                .header("Content-Type", "multipart/form-data; boundary=" + boundary)
                .POST(HttpRequest.BodyPublishers.ofString(body, StandardCharsets.UTF_8)));
        assertEquals(201, created.statusCode());

        assertFalse(get("/api/testimonials").body().contains("Amina"), "non publié avant validation");

        HttpResponse<String> pending = send(req("/api/admin/testimonials?status=PENDING").header("Authorization", ADMIN).GET());
        assertEquals(200, pending.statusCode());
        assertTrue(pending.body().contains("Amina"));
    }

    @Test
    void adminRoutesRequireAuthentication() throws Exception {
        assertEquals(401, get("/api/admin/testimonials").statusCode());
        assertEquals(401, get("/api/admin/messages").statusCode());
    }

    @Test
    void securityHeadersAndHealthEndpoint() throws Exception {
        HttpResponse<String> home = get("/");
        assertTrue(home.headers().firstValue("Content-Security-Policy").orElse("").contains("default-src 'self'"));
        assertEquals("nosniff", home.headers().firstValue("X-Content-Type-Options").orElse(""));
        HttpResponse<String> health = get("/actuator/health");
        assertEquals(200, health.statusCode());
        assertTrue(health.body().contains("UP"));
        assertEquals(404, get("/actuator/env").statusCode());
    }

    private static String part(String boundary, String name, String value) {
        return "--" + boundary + "\r\nContent-Disposition: form-data; name=\"" + name + "\"\r\n\r\n" + value + "\r\n";
    }
}
