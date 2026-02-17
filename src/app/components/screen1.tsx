import React from 'react'
import { useFormContext } from '../context/FormContext'

const Screen1 = () => {
  const { formData, updateFormData } = useFormContext();

  const handleCarMakeSelect = (make: 'Toyota' | 'Kia') => {
    updateFormData({ carMake: make, carModel: null });
  };

  return (
    <div className='h-[500px] flex flex-col justify-center'>
      <h2 className="text-xl font-semibold mb-6 text-center">Select Car Make</h2>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => handleCarMakeSelect('Toyota')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            formData.carMake === 'Toyota'
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Toyota
        </button>
        <button
          onClick={() => handleCarMakeSelect('Kia')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            formData.carMake === 'Kia'
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Kia
        </button>
      </div>
    </div>
  )
}

export default Screen1
 