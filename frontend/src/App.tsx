import "./App.css";
import ReminderOne from "./reminders/components/ReminderOne";
import DrawerMoudleReminderOne from "./reminders/pages/DrawerMoudleReminderPageForms";
import MuiMoudleReminderOne from "./reminders/pages/MuiReminderPageForms";
// import NavHead from "./layout/components/NavHead";

function App() {
  return (
    <>
      <div style={{ width: "500px", height: "500px" }}>
        {/* <NavHead /> */}
        <DrawerMoudleReminderOne />
        <hr />
        <ReminderOne />
        <hr />
        <MuiMoudleReminderOne />
      </div>
    </>
  );
}

export default App;
