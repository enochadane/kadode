import { Dispatch, SetStateAction } from "react";

export interface NavigationProps {
  activePage: number;
  onPageChange: Function;
}

export interface GiftPageProps {
  params: {
    activePage: number;
    onFormSubmit: Function;
  };
}

export interface FormContextProps {
  receiverInfo: {
    name: string;
    email: string;
    occasion: string;
  }[];
  budget: string;
  total: string;
  personalMessage: string;
  setReceiverInfo: Dispatch<SetStateAction<any>>;
  setBudget: Dispatch<SetStateAction<any>>;
  setTotal: Dispatch<SetStateAction<any>>;
  setPersonalMessage: Dispatch<SetStateAction<any>>;
}
