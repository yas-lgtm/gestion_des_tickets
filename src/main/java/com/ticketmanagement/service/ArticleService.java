package com.ticketmanagement.service;

import com.ticketmanagement.dto.ArticleDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ArticleService {
    Page<ArticleDTO> getArticlesByTicketId(Long ticketId, Pageable pageable);
    ArticleDTO getArticleDetail(Long id);
}
