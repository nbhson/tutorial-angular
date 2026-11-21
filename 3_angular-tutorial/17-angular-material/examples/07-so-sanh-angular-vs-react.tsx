// React equivalent: MUI dialog + snackbar
import { Button, Dialog, Snackbar } from '@mui/material';
import { useState } from 'react';

function DeleteDemo() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>Xoa item</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <h2>Xac nhan xoa?</h2>
        <Button onClick={() => { setOpen(false); setToast(true); }}>Xoa</Button>
      </Dialog>
      <Snackbar open={toast} autoHideDuration={5000} onClose={() => setToast(false)}
                message="Da xoa thanh cong" />
    </>
  );
}
