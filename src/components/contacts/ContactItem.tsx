"use client";

import { Contact } from "@/types/contact";
import React from "react";

interface ContactItemProps {
  contact: Contact;
  selectedContacts: string[];
  onContactSelect: Function;
}

const ContactItem = ({
  contact,
  selectedContacts,
  onContactSelect,
}: ContactItemProps) => {
  const isChecked = selectedContacts.includes(contact.uuid);
  return (
    <div
      key={contact.uuid}
      className="flex justify-center items-center space-x-4 p-2"
    >
      <div className="flex justify-between w-full md:w-[40%]">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-profile rounded-full flex items-center justify-center">
            {contact.firstName[0]}
          </div>
          <div>{`${contact.firstName} ${contact.lastName}`}</div>
        </div>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onContactSelect(contact.uuid)}
        />
      </div>
    </div>
  );
};

export default ContactItem;
