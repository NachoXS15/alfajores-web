import { Inicio } from "@dulce/components/inicio/Inicio";
import { recetasSugeridas } from "@dulce/data/recetas";

export default function PaginaInicio() {
  return <Inicio recetas={recetasSugeridas()} />;
}
