package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.ArticleDTO;
import com.ticketmanagement.entity.Article;
import com.ticketmanagement.repository.ArticleRepository;
import com.ticketmanagement.service.ArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class ArticleServiceImpl implements ArticleService {

    @Autowired
    private ArticleRepository articleRepository;

    @Override
    public Page<ArticleDTO> getArticlesByTicketId(Long ticketId, Pageable pageable) {
        Page<Article> articles = articleRepository.findByTicketId(ticketId, pageable);
        return articles.map(this::toDTO);
    }

    @Override
    public ArticleDTO getArticleDetail(Long id) {
        Article article = articleRepository.findById(id).orElse(null);
        return article != null ? toDTO(article) : null;
    }

    private ArticleDTO toDTO(Article article) {
        ArticleDTO dto = new ArticleDTO();
        dto.setId(article.getId());
        dto.setTicketId(article.getTicketId());
        dto.setaSubject(article.getASubject());
        dto.setaBody(article.getABody());
        dto.setCreateTime(article.getCreateTime());
        return dto;
    }
}
