import Classics from "./components/Classics";
import DailyMenu from "./components/DailyMenu";
import Hero from "./components/Hero";
import Locations from "./components/Locations";
import Orders from "./components/Orders";
import PrintedMenu from "./components/PrintedMenu";
import Story from "./components/Story";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <DailyMenu />
      <PrintedMenu />
      <Classics />
      <Story />
      <Orders />
      <Locations />
    </main>
  );
}
