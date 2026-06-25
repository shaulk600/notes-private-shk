// import {
//   useForm,
//   Controller,
// } from "..//../../node_modules/react-hook-form/dist";
import { useForm, Controller } from "react-hook-form";

import { type FormFields } from "../types/formFields.type";

type AddItemFormProps = {
  onSubmit: (data: FormFields) => void;
};
export const AddItemForm = ({ onSubmit }: AddItemFormProps) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: {
      file_a: null,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>הוספת תזכורת</h3>

      <input
        type="text"
        placeholder="טקסט חופשי"
        {...register("text_free", { required: "חובה להזין טקסט" })}
      />
      {errors.text_free && <span>{errors.text_free.message}</span>}

      <Controller
        name="file_a"
        control={control}
        rules={{ required: "חובה לצרף קובץ" }}
        render={({ field }) => (
          <input
            type="file"
            onChange={(e) => field.onChange(e.target.files?.[0] ?? null)}
          />
        )}
      />
      {errors.file_a && <span>{errors.file_a.message}</span>}

      <button type="submit">שמור</button>
    </form>
  );
};
