import React, { useState } from 'react'
import { useFormContext } from '../context/FormContext'

const Screen5 = () => {
  const { formData, updateFormData } = useFormContext();
  const [ssnInput, setSsnInput] = useState('');

  const handleAddressChange = (field: string, value: string) => {
    updateFormData({
      address: {
        ...formData.address,
        [field]: value
      }
    });
  };

  const handleSSNChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setSsnInput(value);
    updateFormData({ ssn: value });
  };

  const handleFireAlarmChange = (hasFireAlarm: boolean) => {
    updateFormData({ hasFireAlarm });
  };

  const formatSSNDisplay = (ssn: string) => {
    if (ssn.length === 0) return '';
    if (ssn.length <= 7) return ssn;
    return `xxxx-xxx-${ssn.slice(-3)}`;
  };

  const showFireAlarmField = formData.address.state === 'FL';

  return (
    <div className='h-[500px] flex flex-col justify-center px-4'>
      <h2 className="text-xl font-semibold mb-6 text-center">What is your address?</h2>
      <div className="max-w-md mx-auto w-full space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Street</label>
          <input
            type="text"
            value={formData.address.street}
            onChange={(e) => handleAddressChange('street', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter street address"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <input
            type="text"
            value={formData.address.city}
            onChange={(e) => handleAddressChange('city', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter city"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
          <input
            type="text"
            value={formData.address.state}
            onChange={(e) => handleAddressChange('state', e.target.value.toUpperCase())}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter state (e.g., FL)"
            maxLength={2}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
          <input
            type="text"
            value={formData.address.zipCode}
            onChange={(e) => handleAddressChange('zipCode', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter zip code"
          />
        </div>

        {showFireAlarmField && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Do you have Fire alarm?</label>
            <div className="flex gap-4">
              <button
                onClick={() => handleFireAlarmChange(true)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  formData.hasFireAlarm
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleFireAlarmChange(false)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  !formData.hasFireAlarm
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">SSN</label>
          <input
            type="text"
            value={ssnInput.length <= 7 ? ssnInput : formatSSNDisplay(ssnInput)}
            onChange={handleSSNChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter 10 digits"
            maxLength={10}
          />
        </div>
      </div>
    </div>
  )
}

export default Screen5
