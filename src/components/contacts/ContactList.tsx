"use client";

import { Contact } from "@/types/contact";
import React from "react";
import ContactItem from "./ContactItem";

interface ContactListProps {
  contacts: Contact[];
  onContactSelect: (uuid: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  onContactSelect,
}) => {
  return (
    <div>
      {contacts.map((contact) => (
        <ContactItem
          key={contact.uuid}
          contact={contact}
          onContactSelect={onContactSelect}
        />
      ))}
    </div>
  );
};

export default ContactList;
