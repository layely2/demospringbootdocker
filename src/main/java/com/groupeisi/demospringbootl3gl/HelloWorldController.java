package com.groupeisi.demospringbootl3gl;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.Map;
import java.util.Set;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.util.HtmlUtils;

@RestController
public class HelloWorldController {

    private static final String HTML_UTF8 = "text/html;charset=UTF-8";
    private static final int MAX_NAME_LENGTH = 80;
    private static final int MAX_DESCRIPTION_LENGTH = 500;
    private static final int MAX_URL_LENGTH = 200;
    private static final Set<String> ALLOWED_PHOTO_TYPES = Set.of("image/jpeg", "image/png", "image/gif", "image/webp");

    private static final Map<String, String> ERROR_MESSAGES = Map.of(
            "name", "Le nom est obligatoire (" + MAX_NAME_LENGTH + " caractères maximum).",
            "description", "La description ne doit pas dépasser " + MAX_DESCRIPTION_LENGTH + " caractères.",
            "link", "Le lien de ta page personnelle n'est pas valide (adresse http(s) de " + MAX_URL_LENGTH + " caractères maximum).",
            "photo", "Ajoutez une photo au format JPG, PNG, GIF ou WebP (5 Mo maximum).");

    private static final String HELLO_PAGE = """
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <meta name="description" content="Groupe ISI - Licence 3 Génie Logiciel : découvrez notre classe et notre communauté.">
                <title>Groupe ISI - L3GL</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <div class="topbar">
                    <div class="topbar-inner">
                        <a class="brand" href="#top">Groupe ISI <span>&middot;</span> L3GL</a>
                        <nav aria-label="Navigation principale">
                            <a href="#about">&Agrave; propos</a>
                            <a href="#learning">Formation</a>
                            <a href="#values">Valeurs</a>
                            <a href="#community">Our Community</a>
                        </nav>
                    </div>
                </div>

                <header class="hero" id="top">
                    <span class="badge">Groupe ISI &middot; Dakar</span>
                    <h1>Hello la super classe L3GL !</h1>
                    <p class="lead">Licence 3 &ndash; G&eacute;nie Logiciel. Une promotion passionn&eacute;e, des projets concrets, une communaut&eacute; soud&eacute;e.</p>
                    <div class="cta">
                        <a class="btn btn-primary" href="#community">Rejoindre la communaut&eacute;</a>
                        <a class="btn btn-ghost" href="#learning">D&eacute;couvrir la formation</a>
                    </div>
                </header>

                <main>
                    <section class="card" id="about">
                        <div class="section-title"><h2>Qui sommes-nous ?</h2></div>
                        <p>
                            La classe <strong>L3GL</strong> du <strong>Groupe ISI</strong> (Institut Sup&eacute;rieur
                            d'Informatique) r&eacute;unit les &eacute;tudiants de troisi&egrave;me ann&eacute;e de Licence
                            en <strong>G&eacute;nie Logiciel</strong>. Notre objectif : concevoir, d&eacute;velopper, tester
                            et d&eacute;ployer des applications fiables et modernes, de l'analyse des besoins
                            jusqu'&agrave; la mise en production.
                        </p>
                    </section>

                    <section class="card" id="learning">
                        <div class="section-title"><h2>Ce que nous apprenons</h2></div>
                        <div class="grid">
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#9749;</div>
                                <h3>D&eacute;veloppement Java</h3>
                                <p>Programmation orient&eacute;e objet et applications Spring Boot.</p>
                            </div>
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#128208;</div>
                                <h3>Conception logicielle</h3>
                                <p>UML, design patterns et architecture des applications.</p>
                            </div>
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#128451;</div>
                                <h3>Bases de donn&eacute;es</h3>
                                <p>Mod&eacute;lisation, SQL et persistance des donn&eacute;es.</p>
                            </div>
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#127760;</div>
                                <h3>Web &amp; API</h3>
                                <p>Services REST, HTTP et d&eacute;veloppement web.</p>
                            </div>
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#128051;</div>
                                <h3>DevOps</h3>
                                <p>Git, Docker et d&eacute;ploiement des applications.</p>
                            </div>
                            <div class="tile">
                                <div class="icon" aria-hidden="true">&#128202;</div>
                                <h3>Gestion de projet</h3>
                                <p>M&eacute;thodes agiles et travail en &eacute;quipe.</p>
                            </div>
                        </div>
                    </section>

                    <section class="card" id="values">
                        <div class="section-title"><h2>Nos valeurs</h2></div>
                        <ul class="values">
                            <li>Rigueur</li>
                            <li>Curiosit&eacute;</li>
                            <li>Esprit d'&eacute;quipe</li>
                            <li>Innovation</li>
                            <li>Excellence</li>
                        </ul>
                    </section>

                    <section class="card" id="community">
                        <div class="section-title"><h2>Our Community</h2></div>
                        <p class="subtitle">Les &eacute;tudiants de la promotion se pr&eacute;sentent et partagent leur page personnelle.</p>
                        {{ERROR}}
                        {{STUDENTS}}
                        <form class="student-form" method="post" action="/hello/students" enctype="multipart/form-data">
                            <h3>Ajoute ta pr&eacute;sentation</h3>
                            <div class="form-row">
                                <label>
                                    Pr&eacute;nom et nom
                                    <input type="text" name="name" maxlength="80" autocomplete="name" required>
                                </label>
                                <label>
                                    <span>Ta page personnelle <small>(optionnel)</small></span>
                                    <input type="text" name="personalUrl" maxlength="200" inputmode="url"
                                           placeholder="https://mon-portfolio.com" autocomplete="url">
                                </label>
                            </div>
                            <label>
                                Description
                                <textarea name="description" maxlength="500"
                                          placeholder="Parle-nous de toi : passions, projets, ambitions..."></textarea>
                            </label>
                            <label>
                                Photo (JPG, PNG, GIF ou WebP &middot; 5 Mo max)
                                <input type="file" name="photo" accept="image/jpeg,image/png,image/gif,image/webp" required>
                            </label>
                            <button class="btn btn-solid" type="submit">Publier</button>
                        </form>
                    </section>
                </main>

                <footer>
                    Groupe ISI &middot; Licence 3 G&eacute;nie Logiciel &middot; Propuls&eacute; par Spring Boot
                </footer>
            </body>
            </html>
            """;

    private final StudentService studentService;

    public HelloWorldController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping(value = "/hello", produces = HTML_UTF8)
    public ResponseEntity<String> sayHello(@RequestParam(required = false) String error){

        String page = HELLO_PAGE
                .replace("{{ERROR}}", renderError(error))
                .replace("{{STUDENTS}}", renderStudents());
        return ResponseEntity.ok(page);
    }

    @PostMapping("/hello/students")
    public ResponseEntity<Void> addStudent(@RequestParam(defaultValue = "") String name,
                                           @RequestParam(defaultValue = "") String description,
                                           @RequestParam(defaultValue = "") String personalUrl,
                                           @RequestParam(required = false) MultipartFile photo) throws IOException {

        name = name.strip();
        description = description.strip();
        String link = normalizeUrl(personalUrl);
        if (name.isEmpty() || name.length() > MAX_NAME_LENGTH) {
            return redirectTo("/hello?error=name#community");
        }
        if (description.length() > MAX_DESCRIPTION_LENGTH) {
            return redirectTo("/hello?error=description#community");
        }
        if (link == null) {
            return redirectTo("/hello?error=link#community");
        }
        if (photo == null || photo.isEmpty() || !ALLOWED_PHOTO_TYPES.contains(photo.getContentType())) {
            return redirectTo("/hello?error=photo#community");
        }

        studentService.add(name, description, link, photo.getBytes(), photo.getContentType());
        return redirectTo("/hello#community");
    }

    @GetMapping("/hello/students/{id}/photo")
    public ResponseEntity<byte[]> studentPhoto(@PathVariable long id){

        return studentService.findById(id)
                .map(student -> ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(student.photoContentType()))
                        .header("X-Content-Type-Options", "nosniff")
                        .body(student.photo()))
                .orElse(ResponseEntity.notFound().build());
    }

    private String renderError(String error) {
        String message = error == null ? null : ERROR_MESSAGES.get(error);
        return message == null ? "" : "<p class=\"alert\">" + HtmlUtils.htmlEscape(message) + "</p>";
    }

    private String renderStudents() {
        var students = studentService.findAll();
        if (students.isEmpty()) {
            return "<p class=\"empty\">Aucun étudiant pour le moment. Sois le premier à te présenter !</p>";
        }

        StringBuilder html = new StringBuilder("<div class=\"students\">");
        for (Student student : students) {
            String name = HtmlUtils.htmlEscape(student.name());
            html.append("<div class=\"student\">")
                    .append("<img src=\"/hello/students/").append(student.id()).append("/photo\" alt=\"Photo de ").append(name).append("\">")
                    .append("<h3>").append(name).append("</h3>")
                    .append("<p>").append(HtmlUtils.htmlEscape(student.description())).append("</p>");
            if (!student.personalUrl().isEmpty()) {
                html.append("<a class=\"btn btn-solid\" href=\"").append(HtmlUtils.htmlEscape(student.personalUrl()))
                        .append("\" target=\"_blank\" rel=\"noopener noreferrer nofollow\">Visiter ma page &#8599;</a>");
            }
            html.append("</div>");
        }
        return html.append("</div>").toString();
    }

    /**
     * Returns the cleaned-up link: empty when none was given, null when it is invalid.
     * Only http(s) links are accepted, so a "javascript:" link can never be rendered.
     */
    private String normalizeUrl(String raw) {
        String url = raw.strip();
        if (url.isEmpty()) {
            return "";
        }
        if (!url.contains("://")) {
            url = "https://" + url;
        }
        if (url.length() > MAX_URL_LENGTH) {
            return null;
        }
        try {
            URI uri = new URI(url);
            boolean webScheme = "http".equalsIgnoreCase(uri.getScheme()) || "https".equalsIgnoreCase(uri.getScheme());
            return webScheme && uri.getHost() != null ? url : null;
        } catch (URISyntaxException e) {
            return null;
        }
    }

    private ResponseEntity<Void> redirectTo(String location) {
        return ResponseEntity.status(HttpStatus.SEE_OTHER).location(URI.create(location)).build();
    }
}
