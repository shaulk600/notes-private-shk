import { useState } from "react";
import { SlideBanner } from "./SlideBanner";
import DateBanner from "./DateBanner";
import { AddItemForm } from "./AddItemForm";

export default function ReminderOne() {
  const [openDateBanner, setOpenDateBanner] = useState(false);
  const [openFormBanner, setOpenFormBanner] = useState(false);
  const [date, setDate] = useState<string | null>(null);

  return (
    <div>
      <h1>Reminder</h1>

      <button onClick={() => setOpenDateBanner(true)}>📅 בחר תאריך</button>

      <button onClick={() => setOpenFormBanner(true)}>➕ הוסף תזכורת</button>

      {/* Banner בחירת תאריך */}
      <SlideBanner
        isOpen={openDateBanner}
        onClose={() => setOpenDateBanner(false)}
      >
        <DateBanner
          onSubmit={(selectedDate) => {
            console.log("date:", selectedDate);
            setDate(selectedDate);
            setOpenDateBanner(false);
          }}
        />
      </SlideBanner>

      {/* Banner טופס */}
      <SlideBanner
        isOpen={openFormBanner}
        onClose={() => setOpenFormBanner(false)}
      >
        <AddItemForm
          onSubmit={(data) => {
            console.log("form:", data, "date:", date);
            setOpenFormBanner(false);
          }}
        />
      </SlideBanner>
    </div>
  );
}
