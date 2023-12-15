"use client";

import { Contact } from "@/types/contact";
import React from "react";
import ContactItem from "./ContactItem";

interface ContactListProps {
  contacts: Contact[];
  selectedContacts: string[];
  onContactSelect: (uuid: string) => void;
}

const ContactList: React.FC<ContactListProps> = ({
  contacts,
  selectedContacts,
  onContactSelect,
}) => {
  return (
    <div className="h-[80%] overflow-y-scroll">
      {contacts.map((contact) => (
        <ContactItem
          key={contact.uuid}
          contact={contact}
          selectedContacts={selectedContacts}
          onContactSelect={onContactSelect}
        />
      ))}
    </div>
  );
};

export default ContactList;
