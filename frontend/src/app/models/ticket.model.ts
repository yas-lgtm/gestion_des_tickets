export interface Ticket {
    id: number;
    tn: string;
    title: string | null;
    queue_id: number;
    ticket_lock_id: number;
    type_id: number | null;
    service_id: number | null;
    sla_id: number | null;
    user_id: number;
    responsible_user_id: number;
    ticket_priority_id: number;
    ticket_state_id: number;
    customer_id: string | null;
    customer_user_id: string | null;
    timeout: number;
    until_time: number;
    escalation_time: number;
    escalation_update_time: number;
    escalation_response_time: number;
    escalation_solution_time: number;
    valid_id: number;
    archive_flag: number;
    create_time_unix: number;
    create_time: string;
    create_by: number;
    change_time: string;
    change_by: number;
}
