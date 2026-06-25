// import { useForm } from "react-hook-form";

// export type FormFields = {
//   text_free ?: string;
//   file_a?: File;
// }
// export type FormNewReminderBannerProps = {
//   onSubmit: (data: FormFields) => void;
// };

// export function FormNewReminderBanner({ onSubmit }: FormNewReminderBannerProps) => {
  
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormFields>();
  
//     return (
//      <form onSubmit={handleSubmit(onSubmit)}>
//       <h3>הוספת פריט</h3>

//       <input
//         placeholder="text free"
//         {...register("text_free", { required: "חובה להזין text" })}
//       />
//       {errors.text_free && <span>{errors.text_free.message}</span>}

//       <input
//         type="file"
//         placeholder="הוסף קובץ"
//         {...register("file_a", {
//           required: true,
//           min: { value: 1, message: "לפחות 1" },
//         })}
//       />
//       {errors.file_a && <span>{errors.file_a.message}</span>}

//       <button type="submit" onClick={}>שמור</button>
//     </form>
//   );
// }

// export default FormNewReminderBanner;
 