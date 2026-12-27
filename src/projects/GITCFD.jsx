import { ProjectBulletList, ProjectSection } from "./ProjectDetailLayout.jsx";

export function GITCFDDetail({ lang }) {
  const isES = lang === "es";

  return (
    <div className="project-detail-flow">
      <ProjectSection title={isES ? "Hojas y referencias" : "Spreadsheets and references"}>
        <ProjectBulletList
          items={
            isES
              ? [
                  "Hojas editables por equipo y una hoja general con fórmulas, referencias entre celdas y autocompletado.",
                  "El inspector permite ajustar la build y consultar valores que las fórmulas pueden usar en sus cálculos.",
                  "Guardado automático en el navegador y exportación a JSON o Excel.",
                ]
              : [
                  "Editable team and general sheets with formulas, cell references, and autocomplete.",
                  "Use the inspector to adjust a build and look up values that formulas can use in calculations.",
                  "Automatic saving in the browser, with JSON and Excel export.",
                ]
          }
        />
      </ProjectSection>

      <ProjectSection title={isES ? "Plantilla de Furina" : "Furina template"}>
        <p>
          {isES
            ? "En el gestor de proyectos, abre «Daño de un golpe». La celda B27 de la hoja general calcula el daño promedio del impacto inicial de la Definitiva de Furina. Puedes editar un bono y ver cómo se actualiza el resultado."
            : "Open the Single-hit damage template from the project manager. Cell B27 in the general sheet calculates the average damage of the first hit of Furina’s Elemental Burst. Edit a bonus to see the result update."}
        </p>
      </ProjectSection>
    </div>
  );
}
