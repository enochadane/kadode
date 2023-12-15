"use client";

import React, { useState } from "react";
import ContactList from "./ContactList";
import { Contact } from "@/types/contact";
import SearchBar from "./SearchBar";
import Link from "next/link";

interface ContactOverlayProps {
  contacts: Contact[];
  selectedContacts: string[];
  onClose: () => void;
  onContactSelect: (id: string) => void;
}

const ContactOverlay: React.FC<ContactOverlayProps> = ({
  contacts,
  selectedContacts,
  onClose,
  onContactSelect,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredContacts = contacts.filter((contact) =>
    `${contact.firstName} ${contact.lastName}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-white p-4">
      <SearchBar
        onClose={onClose}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <hr className="mt-4" />
      <ContactList
        contacts={filteredContacts}
        selectedContacts={selectedContacts}
        onContactSelect={onContactSelect}
      />
      <div className="flex justify-center items-center mb-2">
        <Link
          href={"/contacts"}
          className="bg-primary text-white text-lg py-2 px-8 mt-8 rounded-full"
        >
          Upload CSV
        </Link>
      </div>
    </div>
  );
};

export default ContactOverlay;
