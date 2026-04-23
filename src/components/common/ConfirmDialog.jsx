import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';

const ConfirmDialog = ({ 
  open, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText, 
  cancelText 
}) => {
  const { language } = useThemeContext();
  
  const finalConfirmText = confirmText || getTranslation(language, 'confirm_delete_button');
  const finalCancelText = cancelText || getTranslation(language, 'confirm_cancel_button');

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{finalCancelText}</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          {finalConfirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;