import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-detail',
  templateUrl: './article-detail.component.html',
  styleUrls: ['./article-detail.component.css']
})
export class ArticleDetailComponent implements OnInit {
  article?: Article;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.articleService.getArticleDetail(id).subscribe({
        next: (data) => {
          this.article = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = "Erreur lors du chargement de l'article.";
          this.loading = false;
        }
      });
    } else {
      this.error = "ID d'article invalide.";
      this.loading = false;
    }
  }
}
