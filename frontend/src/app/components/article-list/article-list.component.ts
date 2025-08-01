import { Component, Input, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';

@Component({
    selector: 'app-article-list',
    templateUrl: './article-list.component.html'
})
export class ArticleListComponent implements OnInit {
    @Input() ticketId!: number;
    articles: Article[] = [];

    constructor(private articleService: ArticleService) {}

    ngOnInit() {
        if (this.ticketId) {
            this.articleService.getArticlesByTicketId(this.ticketId)
                .subscribe(data => this.articles = data.content);
        }
    }
}
