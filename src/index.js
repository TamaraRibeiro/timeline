import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import TimelineItem from "./components/timelineItem.jsx";
import { useState } from "react";

function App() {
  const [items, setItems] = useState(timelineItems);
  return (
    <div className="grid place-items-center space-y-8 py-10 px-8 lg:px-16 bg-gradient-to-r from-rose-100/70 to-teal-100/80 min-h-screen">
      <h2 className="text-2xl lg:text-3xl">
        Welcome to your to-do list! {"\u2728"}
      </h2>
      <div className="border border-zinc-200 w-full rounded-xl py-4 px-3 shadow-sm bg-zinc-100">
        <h3 className="text-lg lg:text-xl text-left mb-6">Check your tasks below:</h3>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {items.map((item) => (
            <TimelineItem key={item.id} item={item} setItems={setItems} />
          ))}
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
