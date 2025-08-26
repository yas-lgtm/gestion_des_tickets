export interface Ticket {
    id: number;
    tn: string;
    title: string | null;
    queueId: number;
    ticketPriorityId: number;
    ticketStateId: number;
    typeId: number | null;
    userId: number;
    responsibleUserId: number;
    createTime: string;  // Will store LocalDateTime as string in frontend
    changeTime: string;  // Will store LocalDateTime as string in frontend
    businessDays: number;
}
