export interface Contact {
  uuid: string;
  userUUID: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}
