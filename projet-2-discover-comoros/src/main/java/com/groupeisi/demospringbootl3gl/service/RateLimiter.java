package com.groupeisi.demospringbootl3gl.service;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

/** Limiteur de débit en mémoire (fenêtre glissante) contre les envois abusifs de formulaires. */
@Component
public class RateLimiter {

    private static final int CLEANUP_THRESHOLD = 10_000;

    private final Map<String, Deque<Long>> hits = new ConcurrentHashMap<>();

    /** Renvoie {@code true} si l'action est autorisée, et l'enregistre. */
    public boolean tryAcquire(String key, int maxHits, long windowMillis) {
        long now = System.currentTimeMillis();
        if (hits.size() > CLEANUP_THRESHOLD) {
            hits.entrySet().removeIf(e -> {
                synchronized (e.getValue()) {
                    Long last = e.getValue().peekLast();
                    return last == null || now - last > windowMillis;
                }
            });
        }
        Deque<Long> window = hits.computeIfAbsent(key, k -> new ArrayDeque<>());
        synchronized (window) {
            while (!window.isEmpty() && now - window.peekFirst() > windowMillis) {
                window.pollFirst();
            }
            if (window.size() >= maxHits) {
                return false;
            }
            window.addLast(now);
            return true;
        }
    }
}
