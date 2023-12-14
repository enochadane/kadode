import { NextResponse } from "next/server";

import {
  insertContactsSchema,
  selectContactsSchema,
} from "@/db/models/contacts";
import ContactsRepository from "@/repositories/contacts";
import { Contact } from "@/types/contact";

export async function POST(request: Request) {
  const { contacts, userUUID } = await request.json();
  contacts.map((contact: Partial<Contact>) => {
    insertContactsSchema.parse(contact);
  });
  await ContactsRepository.createContacts(contacts, userUUID);

  return NextResponse.json({ message: "Contacts created successfully." });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userUUID = searchParams.get("uuid");
  const contacts = await ContactsRepository.getContacts(userUUID as string);
  contacts.map((contact: Contact) => {
    selectContactsSchema.parse(contact);
  });

  return NextResponse.json({ contacts });
}
