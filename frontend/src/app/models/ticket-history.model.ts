export interface TicketHistory {
  id: number;
  name: string;
  ticketId: number;
  articleId: number | null;
  historyTypeId: number;
  createTime: string; // We'll keep this as string for date handling in the frontend, but it maps to LocalDateTime
}