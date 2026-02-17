'use client'
import Image from "next/image";
import Link from "next/link";
import Wrapper from "./components/wrapper";
import Screen1 from "./components/screen1";
import Screen2 from "./components/screen2";
import Screen3 from "./components/screen3";
import Screen4 from "./components/screen4";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    setStep(step + 1);
  }

  const handleBack = () => {
    setStep(step - 1);
  }

  return (
    <div className="">
      <main className="max-w-md mx-auto flex flex-col justify-between">
         
         <div className="min-h-[500px] border border-gray-300 rounded-md p-4">
         {step === 1 && <Screen1 />}
          {step === 2 && <Screen2 />}
          {step === 3 && <Screen3 />}
          {step === 4 && <Screen4 />}
         </div>
          
        
        <div className="flex justify-between w-full gap-4">
          <button className="bg-blue-500 text-white p-2 rounded-md cursor-pointer disabled:opacity-50" onClick={handleBack} disabled={step === 1}>Back</button>
          <button className="bg-blue-500 text-white p-2 rounded-md cursor-pointer disabled:opacity-50" onClick={handleNext} disabled={step === 4}>Next</button>
        </div>
      </main>
    </div>
  );
}
