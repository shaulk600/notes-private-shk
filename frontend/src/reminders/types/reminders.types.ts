export type StatusAlert = {
  status: "open" | "close" | "work";
  multiple_alert?: boolean;
};
export type TimeAlert = {
  time: Date;
  status: "open" | "close";
};

export type RemindersNormal = {
  message_id: string;
  message_text?: string;
  message_file?: File;
  message_files?: File[];
  message_Time_create_at?: Date;
  message_Time_alert_at?: TimeAlert[];
  message_status: StatusAlert;
};
