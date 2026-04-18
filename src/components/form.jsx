import Input from "./input";

export default function Form({ testFunc, test, formData, save, clickHandler }) {
  const addItems = function (data) {
    return data.map((item) => {
      return (
        <Input
          key={item.name}
          name={item.name}
          type={item.type}
          value={item.value}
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
      <input value={test} onChange={(e) => testFunc(e)}></input>
      <button className="save" onClick={(e) => save(e)}>
        Save
      </button>
    </form>
  );
}
