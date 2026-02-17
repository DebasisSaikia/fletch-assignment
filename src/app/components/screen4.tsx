import React from 'react'
import { useFormContext } from '../context/FormContext'

const Screen4 = () => {
  const { formData, updateFormData } = useFormContext();

  const handleHouseTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFormData({ houseType: e.target.value as 'Own' | 'Mortgage' | 'Rented' });
  };

  return (
    <div className='h-[500px] flex flex-col justify-center'>
      <h2 className="text-xl font-semibold mb-6 text-center">What type of house do you live in?</h2>
      <div className="max-w-xs mx-auto w-full">
        <select
          value={formData.houseType || ''}
          onChange={handleHouseTypeChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="" disabled>Select house type</option>
          <option value="Own">Own</option>
          <option value="Mortgage">Mortgage</option>
          <option value="Rented">Rented</option>
        </select>
      </div>
    </div>
  )
}

export default Screen4