export type NoticeComponent = {
    id_notice: string;
    title: string;
    date_to_finish?: string;
    date_created: string;
    text_free: string;
    isFile?:boolean;
    file?: string;
}