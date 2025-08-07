export interface TicketHistory {
  id: number;
  name: string;
  history_type_id: number;
  ticket_id: number;
  article_id: number | null;
  type_id: number;
  queue_id: number;
  owner_id: number;
  priority_id: number;
  state_id: number;
  valid_id: number;
  create_time: string;
  create_by: number;
  change_time: string;
  change_by: number;
}