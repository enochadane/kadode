"use client";

/* eslint-disable react/no-unescaped-entities */
import React, { useEffect, useState } from "react";
import { Contact } from "lucide-react";
import { useSession } from "next-auth/react";

import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "@/components/ErrorMessage";
import ContactOverlay from "@/components/contacts/ContactOverlay";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import { Contact as IContact } from "@/types/contact";

interface GiftFormProps {
  onSubmit: Function;
}

const GiftForm: React.FC<GiftFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showContactOverlay, setShowContactOverlay] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { setReceiverInfo } = useFormContext();

  const { data: session } = useSession();
  const { user } = session ?? {};
  useEffect(() => {
    const fetchContacts = async () => {
      setIsLoading(true);
      try {
        const fetchedUser = await fetchUserByEmail(user?.email as string);
        const response = await fetch(`/api/contacts?uuid=${fetchedUser.uuid}`);
        if (response.ok) {
          const data = await response.json();
          setContacts(data.contacts);
          setIsLoading(false);
        } else {
          console.error("Failed to fetch contacts");
        }
      } catch (error: any) {
        console.error("Error fetching contacts:", error);
        setIsLoading(false);
        throw new Error(error.message);
      }
    };

    fetchContacts();
  }, [user?.email]);

  const handleContactSelect = (contactUUID: string) => {
    setSelectedContacts((prevSelected) => {
      if (prevSelected.includes(contactUUID)) {
        return prevSelected.filter((uuid) => uuid !== contactUUID);
      } else {
        return [...prevSelected, contactUUID];
      }
    });
  };

  const handleContinue = () => {
    if (((!name || !email) && selectedContacts.length <= 0) || !occasion) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    setErrorMessage(null);

    let selectedContactsInfo;

    if (selectedContacts.length > 0) {
      selectedContactsInfo = contacts
        .filter((contact: IContact) => selectedContacts.includes(contact.uuid))
        .map((contact: IContact) => ({
          name: `${contact.firstName} ${contact.lastName}`,
          email: contact.email,
          occasion,
        }));
    } else {
      selectedContactsInfo = [{ name, email, occasion }];
    }

    setReceiverInfo(selectedContactsInfo);

    onSubmit();
  };

  return (
    <div className="p-4">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <h2 className="text-2xl font-semibold mb-4">Who's the gift for?</h2>

      {showContactOverlay && (
        <ContactOverlay
          contacts={contacts}
          selectedContacts={selectedContacts}
          onClose={() => setShowContactOverlay(false)}
          onContactSelect={handleContactSelect}
        />
      )}

      <div className="text-gray-800 space-y-4">
        <label className="block mb-2 space-y-2">
          <p>Receiver name</p>
          <div className="flex justify-between border rounded-lg w-full p-2">
            <input
              type="text"
              className="border-gray-300 outline-none"
              value={
                selectedContacts.length > 0
                  ? `${selectedContacts.length} contacts selected`
                  : name
              }
              placeholder="Enter name"
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
            <Contact
              className="cursor-pointer"
              color="gray"
              onClick={() => {
                setShowContactOverlay(true);
              }}
            />
          </div>
        </label>
        <label className="block mb-2 space-y-2">
          <p>Receiver email</p>
          <input
            type="text"
            className="border border-gray-300 p-2 w-full outline-none rounded-lg"
            value={
              selectedContacts.length > 0
                ? `${selectedContacts.length} contacts selected`
                : email
            }
            placeholder="Enter receiver email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </label>
        <label className="block mb-2 space-y-2">
          <p>What's the occasion</p>
          <select
            className="border bg-white p-2 w-full outline-none rounded-lg"
            value={occasion}
            onChange={(e) => {
              setOccasion(e.target.value);
            }}
          >
            <option value="" disabled selected className="text-gray-400">
              Select an occasion
            </option>
            <option value="newyear">New year</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <ContinueButton onClick={handleContinue} text="Continue" />
    </div>
  );
};

export default GiftForm;
