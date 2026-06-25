// import {
//   useForm,
//   Controller,
// } from "../../../node_modules/react-hook-form/dist";
import { useForm, Controller } from "react-hook-form";
type FormValues = {
  date: string;
};

export const dateBanner = ({ onSubmit }: { onSubmit: (d: string) => void }) => {
  const { control, handleSubmit } = useForm<FormValues>();

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data.date))}>
      <h3>בחר תאריך</h3>

      <Controller
        name="date"
        control={control}
        rules={{ required: true }}
        render={({ field }) => <input type="date" {...field} />}
      />

      <button type="submit">אישור</button>
    </form>
  );
};
export default dateBanner;
