import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { AiOutlineFilePdf } from "react-icons/ai";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { useLanguage } from "../../contexts/LanguageContext";

function ProjectCards(props) {
  const { isEnglish } = useLanguage();

  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt="" />
      <Card.Body className="project-card-body">
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        <Card.Text className="project-card-description">
          {props.description}
        </Card.Text>
        <Button variant="primary" href={props.ghLink} target="_blank">
          <BsGithub /> &nbsp;
          {props.isBlog ? "Blog" : "GitHub"}
        </Button>
        {props.pdfLink && (
          <Button
            variant="primary"
            href={props.pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="ms-2"
          >
            <AiOutlineFilePdf /> {isEnglish ? "Thesis (PDF)" : "Tesis (PDF)"}
          </Button>
        )}

        {!props.isBlog && props.demoLink && (
          <Button
            variant="primary"
            href={props.demoLink}
            target="_blank"
            style={{ marginLeft: "10px" }}
          >
            <CgWebsite /> &nbsp;
            {isEnglish ? "Live demo" : "Ver demo"}
          </Button>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
