import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

import { dbConnection } from "@/db";
import { contacts } from "@/db/models/contacts";
import { Contact } from "@/types/contact";

class ContactsRepository {
  private db = dbConnection.db;

  constructor(contactUUID?: string) {
    if (contactUUID) {
    }
  }

  static async createContacts(
    userContacts: Contact[],
    userUUID: string
  ): Promise<Partial<Contact> | any> {
    const contactUUID = uuidv4();
    const contactsRepository = new ContactsRepository(contactUUID);
    const transformedContacts = userContacts.map((contact) => ({
      uuid: uuidv4(),
      userUUID: userUUID,
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: contact.email,
    }));

    await contactsRepository.db.insert(contacts).values(transformedContacts);
  }

  static async getContacts(
    userUUID: string
  ): Promise<Partial<Contact[]> | any> {
    const contactsRepository = new ContactsRepository();

    const userContacts = await contactsRepository.db
      .select()
      .from(contacts)
      .where(eq(contacts.userUUID, userUUID));

    return userContacts;
  }
}

export default ContactsRepository;
