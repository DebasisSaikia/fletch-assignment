import React from 'react'
import { useFormContext } from '../context/FormContext'

const Screen6 = () => {
  const { formData } = useFormContext();

  const isEligible = () => {
    const eligibleModels = {
      Toyota: ['Landcruiser', 'Fortuner'],
      Kia: ['Seltos', 'Carens']
    };

    const hasEligibleModel = formData.carMake && 
      eligibleModels[formData.carMake as keyof typeof eligibleModels]?.includes(formData.carModel || '');

    const hasEligibleHouse = formData.houseType === 'Own' || formData.houseType === 'Mortgage';
    
    const hasFireAlarmIfFL = formData.address.state !== 'FL' || formData.hasFireAlarm;
    
    const hasGoodCreditScore = (formData.bureauScore || 0) > 650;

    return hasEligibleModel && hasEligibleHouse && hasFireAlarmIfFL && hasGoodCreditScore;
  };

  const eligible = isEligible();

  return (
    <div className='h-[500px] flex flex-col justify-center items-center px-4'>
      <div className="text-center max-w-md">
        <div className={`text-2xl font-bold mb-4 ${eligible ? 'text-green-600' : 'text-red-600'}`}>
          {eligible ? '✓' : '✗'}
        </div>
        <h2 className="text-xl font-semibold mb-4">
          {eligible ? 'You are eligible for pre-own car loan' : 'Your application is not eligible for loan'}
        </h2>
        
        {!eligible && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-left">
            <h3 className="font-medium mb-2">Eligibility Requirements:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li className={formData.carMake && ['Landcruiser', 'Fortuner', 'Seltos', 'Carens'].includes(formData.carModel || '') ? 'text-green-600' : 'text-red-600'}>
                • Eligible car model: Toyota (Landcruiser, Fortuner) or Kia (Seltos, Carens)
              </li>
              <li className={formData.houseType === 'Own' || formData.houseType === 'Mortgage' ? 'text-green-600' : 'text-red-600'}>
                • House type: Own or Mortgage
              </li>
              <li className={formData.address.state !== 'FL' || formData.hasFireAlarm ? 'text-green-600' : 'text-red-600'}>
                • Fire alarm: Required for FL state
              </li>
              <li className={(formData.bureauScore || 0) > 650 ? 'text-green-600' : 'text-red-600'}>
                • Credit score: Above 650 (Current: {formData.bureauScore || 'Not checked'})
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default Screen6
