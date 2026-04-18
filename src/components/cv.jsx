import "./cv.css";

export default function CV({ data, onClick }) {
  const general = data.general;
  return (
    <>
      <div className="cv">
        <h1>
          {general[0].value} {general[1].value}
        </h1>
        <div className="general">
          <p>{general[2].value}</p>
          <p>{general[3].value}</p>
        </div>
        <button onClick={onClick}>Edit</button>
      </div>
    </>
  );
}
