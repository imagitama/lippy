import React, { Fragment } from 'react'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'

import { SelectEditableField } from '@/editable-fields'
import { GenericInputProps } from '../../types'

export default ({
  editableField,
  onChange,
  value = [],
  formFields,
}: GenericInputProps<string[], any, SelectEditableField<any>>) => {
  const options =
    typeof editableField.options === 'function'
      ? editableField.options(formFields) // pass the current record/fields
      : editableField.options ?? []
  return (
    <>
      {options.map(({ value: optionValue, label }) => {
        if (optionValue === null) {
          return null
        }

        const isChecked = value && value.includes(optionValue)
        return (
          <Fragment key={optionValue}>
            <FormControlLabel
              label={label}
              control={
                <Checkbox
                  name={editableField.name as string}
                  onChange={() => {
                    const newIsChecked = !isChecked
                    if (newIsChecked) {
                      onChange((value || []).concat([optionValue]))
                    } else {
                      onChange(
                        (value || []).filter((val) => val !== optionValue)
                      )
                    }
                  }}
                  checked={isChecked}
                />
              }
            />
          </Fragment>
        )
      })}
    </>
  )
}
