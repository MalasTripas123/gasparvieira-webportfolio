import {
  ProjectBulletList,
  ProjectReadme,
  ProjectSection,
} from "./ProjectDetailLayout.jsx";

export function FlotanteDetail({ lang }) {
  const isES = lang === "es";

  return (
    <div className="project-detail-flow">
      <ProjectSection title={isES ? "Visión general" : "Overview"}>
        <p>
          {isES
            ? "Flotante es una aplicación de escritorio enfocada en acceso rápido a snippets e imágenes de referencia. La idea central es que el usuario pueda consultar información recurrente sin abandonar su contexto de trabajo."
            : "Flotante is a desktop app focused on quick access to snippets and reference images. Its core idea is helping users consult recurring information without leaving their work context."}
        </p>
      </ProjectSection>

      <ProjectSection title={isES ? "Comportamiento" : "Behavior"}>
        <ProjectBulletList
          items={
            isES
              ? [
                  "Se contrae como un acceso discreto en el borde del monitor.",
                  "Se expande al interactuar con el mouse.",
                  "Usa SQLite para persistir contenido localmente.",
                ]
              : [
                  "Collapses into a discreet access point at the screen edge.",
                  "Expands when the user interacts with the mouse.",
                  "Uses SQLite to persist content locally.",
                ]
          }
        />
      </ProjectSection>

      <ProjectSection title={isES ? "Descarga y uso" : "Download and usage"}>
        <ProjectReadme>
          <p>
            {isES
              ? "Puedes descargar Flotante en formato ZIP desde el enlace de esta ficha."
              : "You can download Flotante as a ZIP file from the link in this project panel."}
          </p>
        </ProjectReadme>
      </ProjectSection>
    </div>
  );
}
