package com.websocket.theomar309.controller; // <-- Ajustado a tu paquete

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String index() {
        return "client"; 
    }
}