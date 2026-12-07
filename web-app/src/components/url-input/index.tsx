import React, { useState } from 'react'

import TextInput, { Props as TextInputProps } from '@/components/text-input'
import { EditableField } from '@/editable-fields'

const UrlInput = ({
  editableField,
  value,
  defaultValue,
  onChange,
  ...textInputProps
}: {
  editableField: EditableField<any>
  value?: string
  defaultValue?: string
  onChange: (newUrl: string) => void
} & Omit<TextInputProps, 'value' | 'onChange'>) => {
  const [userInput, setUserInput] = useState(value || defaultValue || '')

  return (
    <TextInput
      name={editableField.name as string}
      value={value !== undefined ? value : userInput}
      placeholder="Enter a URL"
      onChange={(e) => {
        setUserInput(e.target.value)
        onChange(e.target.value)
      }}
      fullWidth
      label="URL"
      {...textInputProps}
    />
  )
}

export default UrlInput
