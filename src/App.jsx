import { useState } from "react";
import Form from "./components/form";
import CV from "./components/cv.jsx";
import "./App.css";

function App() {
  const [data, setData] = useState({
    general: [
      { name: "Jméno", value: "", type: "text" },
      { name: "Přijmení", value: "", type: "text" },
      { name: "E-mail", value: "", type: "email" },
      { name: "Tel. číslo", value: "", type: "text" },
    ],
    education: [
      {
        name: "Název školy",
        value: "Česká zemědělská univerzita v Praze",
        type: "text",
      },
      { name: "Titul", value: "", type: "text" },
      { name: "Datum studia", value: "", type: "date" },
    ],
    experience: [
      { name: "Název firmy", value: "", type: "text" },
      { name: "Pozice", value: "", type: "text" },
      { name: "Odpovědnost", value: "", type: "text" },
      { name: "Od", value: "", type: "date" },
      { name: "Do", value: "", type: "date" },
    ],
  });

  const [saved, setSaved] = useState(false);

  const changeBackgroundColor = function () {
    const all = document.querySelector("*");
    all.style.backgroundColor = saved
      ? "rgb(177, 155, 155)"
      : "rgb(51, 47, 47)";
  };

  changeBackgroundColor();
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
