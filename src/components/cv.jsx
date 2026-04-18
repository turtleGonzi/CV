import "./cv-style.css";
import moment from "moment";

export default function CV({ data, onClick }) {
  const general = data.general;
  const education = data.education;
  const experience = data.experience;
  return (
    <>
      <div className="cv">
        <h1>
          {education[1].value} {general[0].value} {general[1].value}
        </h1>
        <div className="cv-general">
          <p>{general[2].value}</p>
          <p>{general[3].value}</p>
        </div>
        <h1>Vzdělání</h1>
        <div className="cv-education">
          <div>
            <p>Název školy:</p>
            <p>{education[0].value}</p>
          </div>
          <div>
            <p>Konec ukončení studia:</p>
            <p>{moment(education[2].value).format("DD.MM.YYYY")}</p>
          </div>
        </div>
        <h1>Pracovní zkušenosti</h1>
        <div className="cv-experience">
          <div>
            <p>Název firmy:</p>
            <p>{experience[0].value}</p>
          </div>
          <div>
            <p>Pozice:</p>
            <p>{experience[1].value}</p>
          </div>
          <div>
            <p>Odpovědnost:</p>
            <p>{experience[2].value}</p>
          </div>
          <div>
            <p>Od:</p>
            <p>{experience[3].value}</p>
          </div>
          <div>
            <p>Do:</p>
            <p>{experience[4].value}</p>
          </div>
        </div>
        <button onClick={onClick}>Edit</button>
      </div>
    </>
  );
}
