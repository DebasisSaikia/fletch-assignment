'use client'
import Screen1 from "./screen1";
import Screen2 from "./screen2";
import Screen3 from "./screen3";
import Screen4 from "./screen4";
import Screen5 from "./screen5";
import Screen6 from "./screen6";
import { useState } from "react";
import { FormProvider } from "../context/FormContext";
import { useFormContext } from "../context/FormContext";

function CarLoanAppContent() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { formData, updateFormData } = useFormContext();

  const handleNext = async () => {
    if (step === 4) {
      setLoading(true);
      try {
        const response = await fetch('/api/bureau/score', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ ssn: formData.ssn }),
        });
        
        const data = await response.json();
        
        if (response.ok) {
          updateFormData({ bureauScore: data.bureauScore });
          setStep(step + 1);
        }
      } catch (error) {
        console.error('Error fetching bureau score:', error);
      } finally {
        setLoading(false);
      }
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const shouldDisableNext = () => {
    switch (step) {
      case 1:
        return !formData.carMake;
      case 2:
        return !formData.carModel;
      case 3:
        return !formData.carModel;
      case 4:
        return !formData.address.street || !formData.address.city || 
               !formData.address.state || !formData.address.zipCode || 
               !formData.ssn || loading;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const getScreenToShow = () => {
    if (step === 1) return <Screen1 />;
    if (formData.carMake === 'Toyota' && step === 2) return <Screen2 />;
    if (formData.carMake === 'Kia' && step === 2) return <Screen3 />;
    if (step === 3) return <Screen4 />;
    if (step === 4) return <Screen5 />;
    if (step === 5) return <Screen6 />;
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <main className="relative w-full max-w-md mx-auto flex flex-col bg-white rounded-lg shadow-lg p-6 overflow-hidden" style={{ minHeight: '600px' }}>
         
         <div className="grow flex items-start justify-center overflow-y-auto py-4">
         {getScreenToShow()}
         </div>
          
        
        <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between w-full gap-4 bg-white border-t border-gray-200">
          <button 
            className="flex-1 border border-blue-600 text-blue-600 p-3 rounded-md cursor-pointer disabled:opacity-50 disabled:border-gray-300 disabled:text-gray-400 font-semibold"
            onClick={handleBack} 
            disabled={step === 1}
          >
            Back
          </button>
          <button 
            className="flex-1 bg-black text-white p-3 rounded-md cursor-pointer disabled:opacity-50 disabled:bg-gray-300 flex items-center justify-center gap-2 font-semibold"
            onClick={handleNext} 
            disabled={shouldDisableNext() || step === 5}
          >
            {loading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            Next
          </button>
        </div>
      </main>
    </div>
  );
}

export default function CarLoanApp() {
  return (
    <FormProvider>
      <CarLoanAppContent />
    </FormProvider>
  );
}
