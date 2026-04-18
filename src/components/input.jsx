export default function Input(props) {
  return (
    <>
      <label htmlFor={props.name}>{props.name}</label>
      <input
        name={props.name}
        type={props.type}
        onChange={(e) => props.clickHandler(e, props.name)}
        value={props.value}
      ></input>
    </>
  );
}
