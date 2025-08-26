package com.ticketmanagement.controller;

import com.ticketmanagement.dto.ArticleDTO;
import com.ticketmanagement.service.ArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/articles")
@CrossOrigin(origins = "http://localhost:4200") // Adjust the origin as needed
public class ArticleController {

    @Autowired
    private ArticleService articleService;

    @GetMapping
    public Page<ArticleDTO> getArticlesByTicketId(
        @RequestParam Long ticketId,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return articleService.getArticlesByTicketId(ticketId, pageable);
    }

    @GetMapping("/{id}")
    public ArticleDTO getArticleDetail(@PathVariable Long id) {
        return articleService.getArticleDetail(id);
    }
    // ...existing code...
}