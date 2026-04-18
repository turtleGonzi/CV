import { useState } from "react";
import Form from "./components/form";
import CV from "./components/cv";
import "./App.css";

function App() {
  const [data, setData] = useState({
    general: [
      { name: "Jméno", value: null, type: "text" },
      { name: "Přijmení", value: "Nikolov", type: "text" },
      { name: "E-mail", value: "nikojan@seznam.cz", type: "email" },
      { name: "Tel. číslo", value: "+420 737 018 127", type: "text" },
    ],
    education: [
      {
        name: "Název školy",
        value: "Česká zemědělská univerzita v Praze",
        type: "text",
      },
      { name: "Titul", value: "Bc.", type: "text" },
      { name: "Datum studia", value: "2020-10-05", type: "date" },
    ],
    experience: [
      { name: "Název firmy", value: "Moneta", type: "text" },
      { name: "Pozice", value: "Osobní bankéř", type: "text" },
      { name: "Odpovědnost", value: "Všechno", type: "text" },
      { name: "Od", value: "2020-06-01", type: "date" },
      { name: "Do", value: "2021-05-20", type: "date" },
    ],
  });

  const [saved, setSaved] = useState(false);

  const clickHandler = function (e, name) {
    setData((prev) => {
      const newObj = {};
      for (const [obj, arr] of Object.entries(prev)) {
        newObj[obj] = arr.map((item) => {
          if (item.name === name) {
            return {
              ...item,
              value: e.target.value,
            };
          } else {
            return { ...item };
          }
        });
      }
      return newObj;
    });
  };

  const buttonHandler = function (e) {
    e.preventDefault();
    setSaved((prev) => !prev);
  };

  return (
    <>
      {!saved ? (
        <Form
          formData={data}
          save={buttonHandler}
          clickHandler={clickHandler}
        />
      ) : (
        <CV data={data} onClick={buttonHandler} />
      )}
    </>
  );
}

export default App;
