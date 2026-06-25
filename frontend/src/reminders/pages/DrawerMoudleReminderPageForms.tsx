import { AddItemDialog } from "../components/DrawerMoudleReminderOne";

export default function MuiReminderPageForms() {
  return (
    <div>
      <AddItemDialog onSubmit={(data) => console.log("Submitted:", data)} />
    </div>
  );
}
