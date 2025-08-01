package com.ticketmanagement.service;

import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;
import java.util.Date;
import java.nio.charset.StandardCharsets;

@Service
public class JwtService {
    // Must be at least 32 characters
    private static final String SECRET = "MySuperSecretKeyForJwt123456";

    public String generateToken(String username) {
        long expiryTime = (System.currentTimeMillis() / 1000) + 86400; // in seconds (1 day)

        String header = base64UrlEncode("{\"alg\":\"HS256\",\"typ\":\"JWT\"}");
        String payload = base64UrlEncode("{\"sub\":\"" + username + "\",\"exp\":" + expiryTime + "}");

        String unsignedToken = header + "." + payload;
        String signature = hmacSha256(unsignedToken, SECRET);

        return unsignedToken + "." + signature;
    }

    private String base64UrlEncode(String data) {
        return Base64.getUrlEncoder().withoutPadding()
                .encodeToString(data.getBytes(StandardCharsets.UTF_8));
    }

    private String hmacSha256(String data, String secret) {
        try {
            SecretKeySpec secretKey = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(secretKey);
            byte[] hash = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(hash);
        } catch (Exception e) {
            throw new RuntimeException("Error signing the JWT", e);
        }
    }
}
