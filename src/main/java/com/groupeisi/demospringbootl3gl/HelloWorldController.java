package com.groupeisi.demospringbootl3gl;

import java.io.IOException;
import java.net.URI;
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
    private static final Set<String> ALLOWED_PHOTO_TYPES = Set.of("image/jpeg", "image/png", "image/gif", "image/webp");

    private static final Map<String, String> ERROR_MESSAGES = Map.of(
            "name", "Le nom est obligatoire (" + MAX_NAME_LENGTH + " caractères maximum).",
            "description", "La description ne doit pas dépasser " + MAX_DESCRIPTION_LENGTH + " caractères.",
            "photo", "Ajoutez une photo au format JPG, PNG, GIF ou WebP (5 Mo maximum).");

    private static final String HELLO_PAGE = """
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Groupe ISI - L3GL</title>
                <style>
                    * { box-sizing: border-box; margin: 0; padding: 0; }
                    body {
                        font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                        background: #f4f6fb;
                        color: #1f2937;
                        line-height: 1.6;
                    }
                    header {
                        background: linear-gradient(135deg, #0b3d91, #1565c0);
                        color: #fff;
                        text-align: center;
                        padding: 64px 16px 56px;
                    }
                    header .badge {
                        display: inline-block;
                        background: rgba(255, 255, 255, 0.15);
                        border: 1px solid rgba(255, 255, 255, 0.35);
                        border-radius: 999px;
                        padding: 4px 14px;
                        font-size: 0.85rem;
                        letter-spacing: 0.05em;
                        margin-bottom: 16px;
                    }
                    header h1 { font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 8px; }
                    header p { font-size: 1.15rem; opacity: 0.9; }
                    main { max-width: 960px; margin: -32px auto 48px; padding: 0 16px; }
                    .card {
                        background: #fff;
                        border-radius: 12px;
                        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
                        padding: 28px;
                        margin-bottom: 24px;
                    }
                    .card h2 { color: #0b3d91; font-size: 1.35rem; margin-bottom: 12px; }
                    .grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: 16px;
                    }
                    .tile {
                        background: #eef3fc;
                        border-left: 4px solid #1565c0;
                        border-radius: 8px;
                        padding: 16px;
                    }
                    .tile h3 { font-size: 1rem; margin-bottom: 4px; color: #0b3d91; }
                    .tile p { font-size: 0.92rem; color: #475569; }
                    ul.values { list-style: none; display: flex; flex-wrap: wrap; gap: 10px; }
                    ul.values li {
                        background: #0b3d91;
                        color: #fff;
                        border-radius: 999px;
                        padding: 6px 16px;
                        font-size: 0.9rem;
                    }
                    .students {
                        display: grid;
                        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                        gap: 16px;
                        margin-bottom: 24px;
                    }
                    .student {
                        background: #eef3fc;
                        border-radius: 10px;
                        padding: 20px 16px;
                        text-align: center;
                    }
                    .student img {
                        width: 112px;
                        height: 112px;
                        border-radius: 50%;
                        object-fit: cover;
                        border: 3px solid #1565c0;
                        margin-bottom: 10px;
                    }
                    .student h3 { color: #0b3d91; font-size: 1.05rem; margin-bottom: 4px; overflow-wrap: anywhere; }
                    .student p { font-size: 0.9rem; color: #475569; white-space: pre-line; overflow-wrap: anywhere; }
                    .empty { color: #64748b; font-style: italic; margin-bottom: 24px; }
                    .alert {
                        background: #fdecec;
                        color: #b42318;
                        border: 1px solid #f5c2c0;
                        border-radius: 8px;
                        padding: 10px 14px;
                        margin-bottom: 16px;
                    }
                    .student-form {
                        border-top: 1px solid #e2e8f0;
                        padding-top: 20px;
                        display: grid;
                        gap: 14px;
                    }
                    .student-form h3 { color: #0b3d91; font-size: 1.1rem; }
                    .student-form label { display: grid; gap: 6px; font-weight: 600; font-size: 0.92rem; }
                    .student-form input[type="text"],
                    .student-form textarea {
                        font: inherit;
                        font-weight: 400;
                        border: 1px solid #cbd5e1;
                        border-radius: 8px;
                        padding: 10px 12px;
                        width: 100%;
                    }
                    .student-form textarea { min-height: 100px; resize: vertical; }
                    .student-form input:focus,
                    .student-form textarea:focus { outline: 2px solid #1565c0; border-color: transparent; }
                    .student-form button {
                        justify-self: start;
                        background: #0b3d91;
                        color: #fff;
                        border: none;
                        border-radius: 8px;
                        padding: 10px 22px;
                        font: inherit;
                        font-weight: 600;
                        cursor: pointer;
                    }
                    .student-form button:hover { background: #1565c0; }
                    footer { text-align: center; color: #64748b; font-size: 0.85rem; padding-bottom: 32px; }
                </style>
            </head>
            <body>
                <header>
                    <span class="badge">Groupe ISI &middot; Dakar</span>
                    <h1>Hello la super classe L3GL !</h1>
                    <p>Licence 3 &ndash; G&eacute;nie Logiciel</p>
                </header>

                <main>
                    <section class="card">
                        <h2>Qui sommes-nous ?</h2>
                        <p>
                            La classe <strong>L3GL</strong> du <strong>Groupe ISI</strong> (Institut Sup&eacute;rieur
                            d'Informatique) r&eacute;unit les &eacute;tudiants de troisi&egrave;me ann&eacute;e de Licence
                            en <strong>G&eacute;nie Logiciel</strong>. Notre objectif : concevoir, d&eacute;velopper, tester
                            et d&eacute;ployer des applications fiables et modernes, de l'analyse des besoins
                            jusqu'&agrave; la mise en production.
                        </p>
                    </section>

                    <section class="card">
                        <h2>Ce que nous apprenons</h2>
                        <div class="grid">
                            <div class="tile">
                                <h3>D&eacute;veloppement Java</h3>
                                <p>Programmation orient&eacute;e objet et applications Spring Boot.</p>
                            </div>
                            <div class="tile">
                                <h3>Conception logicielle</h3>
                                <p>UML, design patterns et architecture des applications.</p>
                            </div>
                            <div class="tile">
                                <h3>Bases de donn&eacute;es</h3>
                                <p>Mod&eacute;lisation, SQL et persistance des donn&eacute;es.</p>
                            </div>
                            <div class="tile">
                                <h3>Web &amp; API</h3>
                                <p>Services REST, HTTP et d&eacute;veloppement web.</p>
                            </div>
                            <div class="tile">
                                <h3>DevOps</h3>
                                <p>Git, Docker et d&eacute;ploiement des applications.</p>
                            </div>
                            <div class="tile">
                                <h3>Gestion de projet</h3>
                                <p>M&eacute;thodes agiles et travail en &eacute;quipe.</p>
                            </div>
                        </div>
                    </section>

                    <section class="card">
                        <h2>Nos valeurs</h2>
                        <ul class="values">
                            <li>Rigueur</li>
                            <li>Curiosit&eacute;</li>
                            <li>Esprit d'&eacute;quipe</li>
                            <li>Innovation</li>
                            <li>Excellence</li>
                        </ul>
                    </section>

                    <section class="card" id="about-us">
                        <h2>About us</h2>
                        {{ERROR}}
                        {{STUDENTS}}
                        <form class="student-form" method="post" action="/hello/students" enctype="multipart/form-data">
                            <h3>Ajoute ta pr&eacute;sentation</h3>
                            <label>
                                Pr&eacute;nom et nom
                                <input type="text" name="name" maxlength="80" required>
                            </label>
                            <label>
                                Description
                                <textarea name="description" maxlength="500"
                                          placeholder="Parle-nous de toi : passions, projets, ambitions..."></textarea>
                            </label>
                            <label>
                                Photo (JPG, PNG, GIF ou WebP &middot; 5 Mo max)
                                <input type="file" name="photo" accept="image/jpeg,image/png,image/gif,image/webp" required>
                            </label>
                            <button type="submit">Publier</button>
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
                                           @RequestParam(required = false) MultipartFile photo) throws IOException {

        name = name.strip();
        description = description.strip();
        if (name.isEmpty() || name.length() > MAX_NAME_LENGTH) {
            return redirectTo("/hello?error=name#about-us");
        }
        if (description.length() > MAX_DESCRIPTION_LENGTH) {
            return redirectTo("/hello?error=description#about-us");
        }
        if (photo == null || photo.isEmpty() || !ALLOWED_PHOTO_TYPES.contains(photo.getContentType())) {
            return redirectTo("/hello?error=photo#about-us");
        }

        studentService.add(name, description, photo.getBytes(), photo.getContentType());
        return redirectTo("/hello#about-us");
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
                    .append("<p>").append(HtmlUtils.htmlEscape(student.description())).append("</p>")
                    .append("</div>");
        }
        return html.append("</div>").toString();
    }

    private ResponseEntity<Void> redirectTo(String location) {
        return ResponseEntity.status(HttpStatus.SEE_OTHER).location(URI.create(location)).build();
    }
}
