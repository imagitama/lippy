import React from 'react'
import moment from 'moment'
import Table from '@/components/responsive-table'
import TableBody from '@mui/material/TableBody'
import { TableCell } from '@/components/responsive-table'
import { TableRow } from '@/components/responsive-table'

import DateTimeInput from '@/components/datetime-input'
import { EditableField } from '@/editable-fields'

const DateInput = ({
  editableField,
  value,
  onChange,
}: {
  editableField: EditableField<any>
  value: string
  onChange: (newValue: string) => void
}) => {
  return (
    <div>
      <DateTimeInput
        name={editableField.name as string}
        value={value}
        onChange={onChange}
      />{' '}
      {value && (
        <Table size="small">
          <TableBody>
            <TableRow>
              <TableCell>Local</TableCell>
              <TableCell>
                {new Date(value).toDateString()}{' '}
                {new Date(value).toTimeString()}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>UTC</TableCell>
              <TableCell>
                {moment.utc(value).format('YYYY-MM-DD HH:mm:ss')}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )}
    </div>
  )
}

export default DateInput
