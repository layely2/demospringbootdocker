package com.groupeisi.demospringbootl3gl.config;

import java.time.Duration;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.groupeisi.demospringbootl3gl.service.MediaService;

/** Sert le dossier media/ (photos et vidéos déposées sans reconstruire l'application). */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final MediaService media;

    public WebConfig(MediaService media) {
        this.media = media;
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String location = media.directory().toUri().toString();
        if (!location.endsWith("/")) {
            location = location + "/";
        }
        registry.addResourceHandler("/media/**")
                .addResourceLocations(location)
                .setCacheControl(CacheControl.maxAge(Duration.ofHours(1)).cachePublic());
    }
}
