import { Drawer, Button } from "@mui/material";
import { useState } from "react";
import { AddItemForm } from "./AddItemForm";
import { type FormFields } from "../types/formFields.type";

type FormDrawerProps = {
  onSubmit: (data: FormFields) => void;
};

export const FormDrawer = ({ onSubmit }: FormDrawerProps) => {
  const [open, setOpen] = useState(false);

  const handleSubmit = (data: FormFields) => {
    onSubmit(data);
    setOpen(false); // סוגר Drawer אחרי submit
  };

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        ➕ הוסף
      </Button>

      <Drawer anchor="bottom" open={open} onClose={() => setOpen(false)} >
        <div
          style={{
            padding: 24,
            minHeight: 200,
            border: "3px solid black",
            borderRadius: "15px",
          }}
        >
          <AddItemForm onSubmit={handleSubmit} />
        </div>
      </Drawer>
    </>
  );
};

// יש
// Drawer, Modal, DatePicker

// עובד
// out-of-the-box
