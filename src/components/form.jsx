import Input from "./input";

export default function Form({ formData, setData, save }) {
  const clickHandler = function (e, name) {
    return setData((prev) => {
      for (const [a, b] of Object.entries(prev)) {
        for (const c of b) {
          if (c.name === name) {
            c.value = e.target.value;
          }
        }
      }
      return prev;
    });
  };

  const addItems = function (data) {
    return data.map((item) => {
      return (
        <Input
          key={item.name}
          name={item.name}
          type={item.type}
          clickHandler={clickHandler}
        />
      );
    });
  };

  const itemsGeneral = addItems(formData.general);
  const itemsEducation = addItems(formData.education);
  const itemsPractical = addItems(formData.experience);
  return (
    <form>
      <section className="general">
        <h1>General:</h1>
        {itemsGeneral}
      </section>
      <section className="education">
        <h1>Education:</h1>
        {itemsEducation}
      </section>
      <section className="practical">
        <h1>Education:</h1>
        {itemsPractical}
      </section>
      <button className="save" onClick={save}>
        Save
      </button>
    </form>
  );
}
