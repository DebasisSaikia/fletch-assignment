import React from 'react'

const Wrapper = ({children, handleNext, handleBack}: {children: React.ReactNode, handleNext: () => void, handleBack: () => void}) => {
  return (
    <div className="bg-zinc-50 font-sans">
      {children}

      <div className="flex justify-between w-full gap-4">
      <button>Back</button>

      <button>Next</button>
      </div>

    </div>
  )
}

export default Wrapper
