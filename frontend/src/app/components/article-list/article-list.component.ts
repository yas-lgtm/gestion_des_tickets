import { Component, OnInit } from '@angular/core';
import { Pipe, PipeTransform } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 100, completeWords = false, ellipsis = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;

    if (completeWords) {
      limit = value.substr(0, limit).lastIndexOf(' ');
      if (limit <= 0) return value;
    }

    return `${value.substr(0, limit)}${ellipsis}`;
  }
}

@Component({
  selector: 'app-article-list',
  templateUrl: './article-list.component.html',
  styleUrls: ['./article-list.component.css']
})
export class ArticleListComponent implements OnInit {
  // Configuration
  pageSize = 10;
  currentPage = 1;

  // Data
  articles: any[] = [];
  filteredArticles: any[] = [];
  currentArticle: any = this.createEmptyArticle();
  editingArticle = false;
  showForm = false;

  // Filters
  searchTerm = '';
  ticketIdFilter: number | null = null;
  dateFilter: string | null = null;

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {
    this.loadArticles();
  }

  // Data methods
  async loadArticles(): Promise<void> {
    try {
      this.articleService.getAll().subscribe({
        next: (res) => {
          this.articles = res.content || res;
          this.applyFilters();
        },
        error: (error) => {
          console.error('Erreur lors du chargement des articles', error);
        }
      });
    } catch (error) {
      console.error('Error loading articles', error);
    }
  }

  applyFilters(): void {
    this.filteredArticles = this.articles.filter(article => {
      const matchesSearch = !this.searchTerm ||
        article.a_subject?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        article.a_body?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        article.id.toString().includes(this.searchTerm);

      const matchesTicket = !this.ticketIdFilter || 
        article.ticket_id === this.ticketIdFilter;

      const matchesDate = !this.dateFilter ||
        new Date(article.create_time).toISOString().split('T')[0] === this.dateFilter;

      return matchesSearch && matchesTicket && matchesDate;
    });

    this.currentPage = 1;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.ticketIdFilter = null;
    this.dateFilter = null;
    this.applyFilters();
  }

  // Article CRUD operations
  toggleArticleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.cancelEdit();
    }
  }

  createEmptyArticle(): any {
    return {
      ticket_id: null,
      a_subject: '',
      a_body: '',
      article_type_id: 1,
      article_sender_type_id: 1,
      valid_id: 1
    };
  }

  editArticle(article: any): void {
    this.currentArticle = { ...article };
    this.editingArticle = true;
    this.showForm = true;
  }

  cancelEdit(): void {
    this.currentArticle = this.createEmptyArticle();
    this.editingArticle = false;
  }

  async saveArticle(): Promise<void> {
    try {
      if (this.editingArticle) {
        this.articleService.update(this.currentArticle).subscribe({
          next: () => {
            this.loadArticles();
            this.cancelEdit();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de la mise à jour', err)
        });
      } else {
        this.articleService.create(this.currentArticle).subscribe({
          next: () => {
            this.loadArticles();
            this.cancelEdit();
            this.showForm = false;
          },
          error: (err) => console.error('Erreur lors de la création', err)
        });
      }
    } catch (error) {
      console.error('Error saving article', error);
    }
  }

  async deleteArticle(article: any): Promise<void> {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      try {
        this.articleService.delete(article.id).subscribe({
          next: () => this.loadArticles(),
          error: (err) => console.error('Erreur lors de la suppression', err)
        });
      } catch (error) {
        console.error('Error deleting article', error);
      }
    }
  }

  // Pagination
  get totalPages(): number {
    return Math.ceil(this.filteredArticles.length / this.pageSize);
  }

  get hasFilters(): boolean {
    return !!this.searchTerm || !!this.ticketIdFilter || !!this.dateFilter;
  }

  getPaginatedArticles(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredArticles.slice(start, start + this.pageSize);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
}