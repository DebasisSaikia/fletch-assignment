import React, { useState, useEffect } from 'react'
import { useFormContext } from '../context/FormContext'

const Screen2 = () => {
  const { formData, updateFormData } = useFormContext();
  const [models, setModels] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToyotaModels = async () => {
      try {
        const response = await fetch('/api/toyota/models');
        const data = await response.json();
        setModels(data.models || []);
      } catch (error) {
        console.error('Error fetching Toyota models:', error);
        setModels(['Landcruiser', 'Innova', 'Fortuner']);
      } finally {
        setLoading(false);
      }
    };

    fetchToyotaModels();
  }, []);

  const handleModelSelect = (model: string) => {
    updateFormData({ carModel: model });
  };

  if (loading) {
    return (
      <div className='h-[500px] flex items-center justify-center'>
        <div className="text-lg">Loading models...</div>
      </div>
    );
  }

  return (
    <div className='h-[500px] flex flex-col justify-center'>
      <h2 className="text-xl font-semibold mb-6 text-center">Select Toyota Model</h2>
      <div className="flex flex-col gap-3 max-w-xs mx-auto w-full">
        {models.map((model) => (
          <button
            key={model}
            onClick={() => handleModelSelect(model)}
            className={`px-4 py-3 rounded-lg font-medium transition-colors ${
              formData.carModel === model
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {model}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Screen2
