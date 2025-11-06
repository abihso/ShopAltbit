/* eslint-disable prettier/prettier */
/* eslint-disable react/prop-types */

import { Alert } from "@mui/material"

const AlertMessage = ({severity,message}) => {
  return (
   <Alert severity={severity}> {message} </Alert>
  )
}

export default AlertMessage