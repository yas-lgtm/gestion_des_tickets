export interface TicketHistory {
    id: number;
    name: string;
    ticketId: number;
    articleId?: number;
    historyTypeId: number;
    createTime: string;
}