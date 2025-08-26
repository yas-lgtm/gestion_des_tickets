export interface TicketPriority {
    id: number;           // Short in Java
    name: string;
    validId: number;      // Short in Java
    createTime: string;   // LocalDateTime in Java
    createBy: number;     // Integer in Java
    changeTime: string;   // LocalDateTime in Java
    changeBy: number;     // Integer in Java
}