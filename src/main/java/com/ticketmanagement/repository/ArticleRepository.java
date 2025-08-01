package com.ticketmanagement.repository;

import com.ticketmanagement.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ArticleRepository extends JpaRepository<Article, Long> {
    // ...existing code...
    List<Article> findByTicketId(Long ticketId);
    org.springframework.data.domain.Page<Article> findByTicketId(Long ticketId, org.springframework.data.domain.Pageable pageable);
}