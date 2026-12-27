import {
  ProjectBulletList,
  ProjectMediaGrid,
  ProjectSection,
} from "./ProjectDetailLayout.jsx";

export function ReshapeDetail({ lang }) {
  const isES = lang === "es";

  return (
    <div className="project-detail-flow">
      <ProjectSection title={isES ? "Análisis y planificación" : "Analysis and planning"}>
        <ProjectBulletList
          items={
            isES
              ? [
                  "Revisa el arma, los talentos y los artefactos de cada personaje importado desde Enka.Network.",
                  "Compara las piezas equipadas por valor de tiradas (RV) y valor crítico (CV), y filtra el registro de artefactos por set o pieza.",
                  "Parte de una build recomendada o define tus propias metas. El planificador proyecta los atributos del personaje según cómo distribuyas las tiradas de subatributos.",
                  "Simula la remodelación de un artefacto para evaluar cómo cambiaría su aporte a la build.",
                ]
              : [
                  "Review the weapon, talents, and artifacts of each character imported from Enka.Network.",
                  "Compare equipped pieces by roll value (RV) and crit value (CV), and filter the artifact inventory by set or slot.",
                  "Start from a recommended build or set your own goals. The planner projects character stats based on how you allocate substat rolls.",
                  "Simulate reshaping an artifact to see how it would affect the build.",
                ]
          }
        />
      </ProjectSection>

      <ProjectMediaGrid
        items={[
          {
            src: "/reshape-artifacts.webp",
            alt: isES
              ? "Artefactos equipados de Shogun Raiden con sus valores RV y CV"
              : "Raiden Shogun's equipped artifacts with RV and CV scores",
            caption: isES ? "Atributos, RV y CV por pieza equipada." : "Stats, RV, and CV for each equipped piece.",
          },
          {
            src: "/reshape-planner.webp",
            alt: isES
              ? "Planificador de atributos de Shogun Raiden con el presupuesto de tiradas"
              : "Raiden Shogun's stat planner showing the roll budget",
            caption: isES ? "Proyección de atributos y presupuesto de tiradas." : "Projected stats and the substat roll budget.",
          },
        ]}
      />

      <ProjectSection title={isES ? "Perfiles y exportación" : "Profiles and export"}>
        <p>
          {isES
            ? "Puedes guardar perfiles como favoritos, vincular tu perfil de Genshin Impact para compartir tus planes y exportar fichas de personaje en PNG."
            : "You can bookmark profiles, link your Genshin Impact profile to share your plans, and export character cards as PNGs."}
        </p>
      </ProjectSection>
    </div>
  );
}
