/* eslint-disable prettier/prettier */
/* eslint-disable react/prop-types */
import * as React from 'react';
import dayjs from 'dayjs';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import TextField from '@mui/material/TextField';

export default function DatePickerYearsOrder({ setOrders, day }) {
  const config = day ? ['year', 'month','day'] : ['year', 'month']
  const [selectedDate, setSelectedDate] = React.useState(dayjs());
  const handleDateChange = async (newValue) => {
    setSelectedDate(newValue);
    const data = {
      value: newValue?.format('YYYY-MM-DD'),
      day : true
    }
    const response = await window.electronAPI.searchByDate.searchByDate(data);
    setOrders(response)
  };
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label="Years in descending order"
        maxDate={dayjs()}
        openTo="year"
        views={config}
        yearsOrder="desc"
        value={selectedDate}
        onChange={handleDateChange}
        renderInput={(params) => <TextField  {...params} sx={{ minWidth: 250 }} />}
      />
    </LocalizationProvider>
  );
}
