package com.groupeisi.demospringbootl3gl.web;

import org.springframework.http.HttpStatus;

/** Erreur métier renvoyée au client sous forme JSON {@code {"error": "<code>"}}. */
public class ApiException extends RuntimeException {

    private final HttpStatus status;
    private final String code;

    public ApiException(HttpStatus status, String code) {
        super(code);
        this.status = status;
        this.code = code;
    }

    public HttpStatus getStatus() { return status; }
    public String getCode() { return code; }
}
