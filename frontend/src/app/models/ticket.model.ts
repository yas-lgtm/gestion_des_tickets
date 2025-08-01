export interface Ticket {
    id: number;
    tn: string;
    title: string;
    queueId: number;
    ticketPriorityId: number;
    ticketStateId: number;
    typeId: number;
    userId: number;
    responsibleUserId: number;
    createTime: string;
    changeTime: string;
    businessDays: number;
}
