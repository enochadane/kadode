export interface Gift {
  uuid?: string;
  giverUserUUID: string;
  receiverName: string;
  receiverEmail: string;
  occasion: string;
  amount: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}
