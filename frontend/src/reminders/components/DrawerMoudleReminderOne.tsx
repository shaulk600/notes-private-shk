import * as Dialog from "..//../../node_modules/@radix-ui/react-dialog/dist";
// @radix-ui/react-dialog";
import { useState } from "react";
import { AddItemForm } from "./AddItemForm";
import { type FormFields } from "../types/formFields.type";

type AddItemDialogProps = {
  onSubmit: (data: FormFields) => void;
};

export const AddItemDialog = ({ onSubmit }: AddItemDialogProps) => {
  const [open, setOpen] = useState(false);
  // const [close, setClose] = useState(false);

  const handleSubmit = (data: FormFields) => {
    onSubmit(data);
    // אחרי הכל
    setOpen(false);
    console.log("onSubmit: ", onSubmit);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button>➕ הוסף</button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay />

        <Dialog.Content>
          <AddItemForm onSubmit={handleSubmit} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AddItemDialog;
