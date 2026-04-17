import { useState } from "react";
import Form from "./components/form";
import "./App.css";

function App() {
  const [data, setData] = useState({
    general: [
      { name: "jmeno", value: null, type: "text" },
      { name: "prijmeni", value: null, type: "text" },
      { name: "mail", value: null, type: "email" },
      { name: "number", value: null, type: "number" },
    ],
    education: [
      { name: "skola", value: null, type: "text" },
      { name: "titul", value: null, type: "text" },
      { name: "datum sudia", value: null, type: "date" },
    ],
    experience: [
      { name: "firma", value: null, type: "text" },
      { name: "pozice", value: null, type: "text" },
      { name: "odpovednost", value: null, type: "text" },
      { name: "od", value: null, type: "date" },
      { name: "do", value: null, type: "date" },
    ],
  });

  const [saved, setSaved] = useState(true);

  const save = function () {
    setSaved(true);
  };

  return saved && <Form formData={data} setData={setData} save={save} />;
}

export default App;
