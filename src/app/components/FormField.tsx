'use client'

import React from 'react'

interface FormFieldProps {
  labelName: string
  placeholder: string
  inputType: string
  isTextArea?: boolean
  value: string
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

const FormField = ({ labelName, placeholder, inputType, isTextArea, value, handleChange }: FormFieldProps) => {
  return (
    <label className="flex-1 w-full flex flex-col">
      {labelName && (
        <span className="font-poppins font-medium text-[14px] leading-[22px] text-brand-700 mb-[10px]">{labelName}</span>
      )}
      {isTextArea ? (
        <textarea 
          required
          value={value}
          onChange={handleChange}
          rows={10}
          placeholder={placeholder}
          className="py-[15px] sm:px-[25px] px-[15px] outline-none border-[1px] border-white/30 bg-white/60 font-poppins text-brand-700 text-[14px] placeholder:text-brand-400 rounded-[16px] sm:min-w-[300px] focus:ring-2 focus:ring-brand-200 transition-all duration-300"
        />
      ) : (
        <input 
          required
          value={value}
          onChange={handleChange}
          type={inputType}
          step="0.1"
          placeholder={placeholder}
          className="py-[15px] sm:px-[25px] px-[15px] outline-none border-[1px] border-white/30 bg-white/60 font-poppins text-brand-700 text-[14px] placeholder:text-brand-400 rounded-[16px] sm:min-w-[300px] focus:ring-2 focus:ring-brand-200 transition-all duration-300"
        />
      )}
    </label>
  )
}

export default FormField 