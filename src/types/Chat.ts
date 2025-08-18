export type Sender = "user" | "bot";

export interface Message {
  text: string;
  isRelatedQuestion?: boolean;
}

export interface MessageStored extends Message {
  sender: Sender;
}
