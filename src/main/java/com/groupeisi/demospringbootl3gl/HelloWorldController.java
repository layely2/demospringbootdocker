package com.groupeisi.demospringbootl3gl;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloWorldController {


    @GetMapping("/hello")
    public ResponseEntity<String> sayHello(){

        return ResponseEntity.ok("Hello la super class L3GL !!!");
    }
}
