import { Fragment } from "react";
import { experiences, formations, parcoursResume, profile } from "../data/portfolio";
import { DiplomaIcon, HeartIcon, JobIcon, LangIcon } from "./Icons";

const Item = ({ icon, title, date, place }) => (
  <div className="card-item static">
    <div className="icon">{icon}</div>
    <div className="text-description">
      <h3>{title} {date && <span>{date}</span>}</h3>
      <p>{place}</p>
    </div>
  </div>
);

const List = ({ items }) =>
  items.map((it, i) => (
    <Fragment key={i}>
      {i > 0 && <span className="separator" />}
      <Item {...it} />
    </Fragment>
  ));

export default function ProfilContent() {
  return (
    <div className="profil-wrapper">
      <div className="image" />
      <div className="content">
        <h2>{parcoursResume.title}</h2>
        <div className="content-section">
          <div className="card-wrapper">
            <List
              items={[
                { icon: <div className="avatar" />, title: profile.fullName.toUpperCase(), place: parcoursResume.headline },
                { icon: <LangIcon />, title: "Langues", place: parcoursResume.languages },
                { icon: <HeartIcon />, title: "Centres d'intérêt", place: parcoursResume.interests },
              ]}
            />
          </div>
          <h2>Formations</h2>
          <div className="card-wrapper">
            <List items={formations.map((f) => ({ icon: <DiplomaIcon />, title: f.title, date: f.period, place: `${f.school}, ${f.location}` }))} />
          </div>
          <h2>Expériences</h2>
          <div className="card-wrapper">
            <List items={experiences.map((e) => ({ icon: <JobIcon />, title: e.title, date: e.period, place: e.company }))} />
          </div>
        </div>
      </div>
    </div>
  );
}
