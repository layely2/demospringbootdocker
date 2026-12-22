package com.groupeisi.demospringbootl3gl.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Photos et vidéos réelles déposées par l'équipe dans le dossier {@code media/} (volume Docker en production).
 * Convention : {@code <clé>.jpg|png|webp} pour une image, {@code <clé>.mp4|webm} pour une vidéo, et
 * éventuellement {@code <clé>.txt} dont la première ligne indique l'auteur et la licence (crédit affiché).
 * Les clés attendues sont celles de la colonne image_key (ex. {@code nature-beaches}, {@code hero}).
 * Tant qu'aucun fichier n'existe pour une clé, le site affiche une illustration générée.
 */
@Service
public class MediaService {

    private static final Pattern FILE = Pattern.compile("^([a-zA-Z0-9_-]{1,80})\\.(jpg|jpeg|png|webp|mp4|webm)$");
    private static final int MAX_CREDIT = 200;

    private final Path directory;

    public MediaService(@Value("${app.media-dir:media}") String mediaDir) {
        this.directory = Path.of(mediaDir).toAbsolutePath().normalize();
    }

    public Path directory() {
        return directory;
    }

    /** Clé de média → {image, video, credit} (champs absents si non fournis). */
    public Map<String, Map<String, String>> list() {
        Map<String, Map<String, String>> result = new LinkedHashMap<>();
        if (!Files.isDirectory(directory)) {
            return result;
        }
        try (Stream<Path> files = Files.list(directory)) {
            files.sorted().forEach(path -> {
                Matcher m = FILE.matcher(path.getFileName().toString());
                if (!m.matches() || !Files.isRegularFile(path)) {
                    return;
                }
                String key = m.group(1);
                String ext = m.group(2).toLowerCase(Locale.ROOT);
                Map<String, String> entry = result.computeIfAbsent(key, k -> new LinkedHashMap<>());
                String field = ext.equals("mp4") || ext.equals("webm") ? "video" : "image";
                entry.putIfAbsent(field, path.getFileName().toString());
                String credit = readCredit(key);
                if (credit != null) {
                    entry.put("credit", credit);
                }
            });
        } catch (IOException e) {
            return result;
        }
        return result;
    }

    private String readCredit(String key) {
        Path file = directory.resolve(key + ".txt");
        if (!Files.isRegularFile(file)) {
            return null;
        }
        try {
            String line = Files.readAllLines(file, StandardCharsets.UTF_8).stream()
                    .findFirst().orElse("").strip();
            if (line.isEmpty()) {
                return null;
            }
            return line.length() > MAX_CREDIT ? line.substring(0, MAX_CREDIT) : line;
        } catch (IOException e) {
            return null;
        }
    }
}
