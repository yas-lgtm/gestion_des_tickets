export interface User {
    id: number;
    login: string;
    pw: string;
    title?: string;
    first_name: string;
    last_name: string;
    valid_id: number;
    create_time: string;
    create_by: number;
    change_time: string;
    change_by: number;
}
