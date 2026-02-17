'use client'
import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FormData {
  carMake: 'Toyota' | 'Kia' | null;
  carModel: string | null;
  houseType: 'Own' | 'Mortgage' | 'Rented' | null;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  hasFireAlarm: boolean;
  ssn: string;
  bureauScore: number | null;
}

interface FormContextType {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  resetFormData: () => void;
}

const defaultFormData: FormData = {
  carMake: null,
  carModel: null,
  houseType: null,
  address: {
    street: '',
    city: '',
    state: '',
    zipCode: ''
  },
  hasFireAlarm: true,
  ssn: '',
  bureauScore: null
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [formData, setFormData] = useState<FormData>(defaultFormData);

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({
      ...prev,
      ...data,
      ...(data.address && { address: { ...prev.address, ...data.address } })
    }));
  };

  const resetFormData = () => {
    setFormData(defaultFormData);
  };

  return (
    <FormContext.Provider value={{ formData, updateFormData, resetFormData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};
