/* eslint-disable prettier/prettier */
/* eslint-disable react/prop-types */
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { RiDeleteBin5Line } from "react-icons/ri"; 


export default function AlertDialog({id}) {
  const [open, setOpen] = React.useState(false);
  const [deleteRecord,setDeleteRecord] = React.useState(1)
  const handleClickOpen = () => {
    setOpen(true);
  };
  const deleteUser = async (id) => {
    try {
      const response = await window.deleteUser.deleteUser(id)
      return response
    } catch (error) {
      return error.message
    } finally {
      setDeleteRecord(1)
    }
  }
  if (deleteRecord == 3) {
    deleteUser(id)
  }
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div onClick={handleClickOpen} className='bg-[#DC3545] p-2 rounded-md'>
          <RiDeleteBin5Line className="text-white" />
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Do you really want to delete this record ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            handleClose();
            setDeleteRecord(2)
          }}>NO</Button>
          <Button onClick={() => {
            handleClose();
            setDeleteRecord(3)
          }} autoFocus>
            YES
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
