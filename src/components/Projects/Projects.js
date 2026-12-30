
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// Imágenes originales de la plantilla (comentadas).
// import leaf from "../../Assets/Projects/leaf.png";
// import emotion from "../../Assets/Projects/emotion.png";
// import editor from "../../Assets/Projects/codeEditor.png";
// import chatify from "../../Assets/Projects/chatify.png";
// import suicide from "../../Assets/Projects/suicide.png";
// import bitsOfCode from "../../Assets/Projects/blog.png";

import muse from "../../Assets/Projects/muse-agn-mergers.png";
import galah from "../../Assets/Projects/galah_project.png";
import globular_cluster from "../../Assets/Projects/binary_fraction.png";
import pkollector from "../../Assets/Projects/pkollector_logo.png";
import finance_tracker from "../../Assets/Projects/finance_tracker_logo.png";
import { useLanguage } from "../../contexts/LanguageContext";

function Projects() {
  const { isEnglish } = useLanguage();

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          {isEnglish ? "My " : "Mis "}
          <strong className="purple">
            {isEnglish ? "Projects" : "Trabajos"}
          </strong>
        </h1>

        <p style={{ color: "white" }}>
          {isEnglish
            ? "A selection of some of my projects."
            : "Una selección de algunos de mis proyectos."}
        </p>

        <Row style={{ justifyContent: "flex-start", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={muse}
              title={
                isEnglish
                  ? "Active galactic nuclei in merging galaxies"
                  : "Núcleos activos en fusiones de galaxias"
              }
              description={
                isEnglish
                  ? "When two galaxies merge, does the growth of their central black holes coincide with higher rates of star formation? For my undergraduate thesis, I studied 14 galaxy mergers using VLT/MUSE integral-field spectroscopy and BPT diagnostic diagrams. I identified five dual AGN candidates across different merger stages. The results suggest that both black holes can grow at the same time even when their host galaxies are forming very few stars."
                  : "Cuando dos galaxias se fusionan, ¿coincide el crecimiento de sus agujeros negros con una mayor tasa de formación estelar? En mi tesis de licenciatura estudié 14 fusiones mediante espectroscopía de campo integral con VLT/MUSE y diagramas de diagnóstico BPT. Identifiqué cinco candidatos a AGN duales en distintas etapas de fusión. Los resultados sugieren que ambos agujeros negros pueden crecer a la vez incluso cuando sus galaxias forman muy pocas estrellas."
              }
              ghLink="https://github.com/pablo-dz/muse-agn-mergers"
              pdfLink="https://raw.githubusercontent.com/pablo-dz/muse-agn-mergers/main/report/thesis.pdf"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={galah}
              isBlog={false}
              title={
                isEnglish
                  ? "GALAH DR4: Random Forest for the Milky Way"
                  : "GALAH DR4: Random Forest para la Vía Láctea"
              }
              description={
                isEnglish
                  ? "Development of Random Forest machine learning models using spectroscopic data from more than 900,000 stars in the GALAH DR4 catalog. The project explores classification of the Milky Way's components, prediction of chemical abundances, and estimation of stellar ages from their chemical composition."
                  : "Desarrollo de modelos de aprendizaje automático mediante Random Forest, utilizando datos espectroscópicos de más de 900.000 estrellas del catálogo GALAH DR4. El proyecto explora la clasificación de las distintas componentes de la Vía Láctea, la predicción de abundancias químicas y la estimación de edades estelares a partir de su composición química."
              }
              ghLink="https://github.com/pablo-dz/GALAH-Galactic-Archaeology"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={globular_cluster}
              isBlog={false}
              title={
                isEnglish
                  ? "Binary fraction in globular clusters: Gaia DR3 + MIST"
                  : "Fracción binaria en cúmulos globulares: Gaia DR3 + MIST"
              }
              description={
                isEnglish
                  ? "Estimation of the main-sequence binary fraction (MS-MS) in eight globular clusters using Gaia DR3 astrometric and photometric data and MIST isochrones. The project implements the binary identification method of Pang et al. (2023a) and conducts a preliminary analysis of the relationship between binary fraction and cluster age."
                  : "Estimación de la fracción de estrellas binarias de secuencia principal (MS-MS) en ocho cúmulos globulares, utilizando datos astrométricos y fotométricos de Gaia DR3 e isócronas MIST. El proyecto implementa el método de identificación de binarias de Pang et al. (2023a) y realiza un análisis preliminar de la relación entre la fracción binaria y la edad de los cúmulos."
              }
              ghLink="https://github.com/pablo-dz/gaia-binary-stars"
            />
          </Col>

           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={pkollector}
              isBlog={false}
              title="PKollector"
              description={
                isEnglish
                  ? "A web application for managing Pokémon TCG collections. It lets users register cards, track quantities, organize inventories, and keep track of missing cards. Created to address a personal need, the project uses programming tools to solve an everyday problem."
                  : "Una aplicación web desarrollada para gestionar colecciones de Pokémon TCG, permitiendo registrar cartas, administrar cantidades, organizar inventarios y realizar un seguimiento de las cartas faltantes. El proyecto surge de una necesidad personal y utiliza herramientas de programación para desarrollar una solución práctica a un problema cotidiano."
              }
              ghLink="https://github.com/pablo-dz/PKollector"
              demoLink="https://p-kollector.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={finance_tracker}
              isBlog={false}
              title="Finance Tracker"
              description={
                isEnglish
                  ? "A monthly financial dashboard to understand how your money evolves over time, with accounts, budgets, and savings goals. Track your spending, monitor your savings, and reach your financial objectives with an intuitive interface."
                  : "Un dashboard mensual para entender cómo evoluciona tu dinero, con cuentas, presupuestos y metas de ahorro. Realiza un seguimiento de tus gastos, monitorea tus ahorros y alcanza tus objetivos financieros con una interfaz intuitiva."
              }
              ghLink="https://github.com/pablo-dz/finance-tracker"
              demoLink="https://finance-tracker-akxi.onrender.com"
            />
          </Col>

          {/*
          =====================================================
          PROYECTOS ORIGINALES DE LA PLANTILLA
          =====================================================

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Chatify"
              description="Personal Chat Room or Workspace"
              ghLink="https://github.com/soumyajit4419/Chatify"
              demoLink="https://chatify-49.web.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={true}
              title="Bits-0f-C0de"
              description="My personal blog containing articles about programming and web development."
              ghLink="https://github.com/soumyajit4419/Blogs"
              demoLink="https://blogs-sigma-six.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Editor.io"
              description="Online code editor supporting multiple programming languages."
              ghLink="https://github.com/soumyajit4419/Editor.io"
              demoLink="https://editor-io.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Plant AI"
              description="A web application that uses machine learning to identify plant species."
              ghLink="https://github.com/soumyajit4419/Plant-AI"
              demoLink="https://plant-ai.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="AI for Social Good"
              description="A project using artificial intelligence to address social challenges."
              ghLink="https://github.com/soumyajit4419/AI-for-Social-Good"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="A computer vision project for face recognition and emotion detection."
              ghLink="https://github.com/soumyajit4419/Face-Recognition"
            />
          </Col>

          */}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
