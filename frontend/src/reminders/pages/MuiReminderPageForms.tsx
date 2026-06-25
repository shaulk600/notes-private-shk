import { FormDrawer } from "../components/MuiMoudleReminderOne";

export default function MuiReminderPageForms() {
  return (
    <div>
      <FormDrawer onSubmit={(data) => console.log("Submitted:", data)} />
    </div>
  );
}
