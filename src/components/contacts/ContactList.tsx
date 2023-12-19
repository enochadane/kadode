"use client";

import { Contact } from "@/types/contact";
import React from "react";
import ContactItem from "./ContactItem";
import Link from "next/link";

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
    <div className="h-full overflow-y-scroll">
      <div className="flex flex-col justify-center pb-28 ">
        {contacts.map((contact) => (
          <ContactItem
            key={contact.uuid}
            contact={contact}
            selectedContacts={selectedContacts}
            onContactSelect={onContactSelect}
          />
        ))}

        <div
          className={`flex justify-center items-center ${
            contacts.length > 0 ? "fixed bottom-4 left-0 w-full" : "mt-10"
          }`}
        >
          <Link
            href={"/contacts"}
            className="bg-primary text-white text-lg py-2 px-8 rounded-full"
          >
            Upload CSV
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContactList;
