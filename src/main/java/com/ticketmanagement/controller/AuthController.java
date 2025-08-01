package com.ticketmanagement.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import com.ticketmanagement.service.JwtService;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password)
        );
        Instant instance = Instant.now();
        String scope = authentication.getAuthorities().
                stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(" "));
        JwtClaimsSet claimsSet = JwtClaimsSet.builder()
                .issuedAt(instance)
                .expiresAt(instance.plus(10, ChronoUnit.MINUTES))
                .subject(email)
                .claim("scope", scope)
                .build();
        JwtEncoderParameters encoderParameters =
                JwtEncoderParameters.from(
                        JwsHeader.with(MacAlgorithm.HS512).build()
                        , claimsSet
                );
        String jwt = jwtEncoder.encode(encoderParameters).getTokenValue();
        return Map.of("access-token",jwt);
    }
}
