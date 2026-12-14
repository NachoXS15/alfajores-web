import { Link } from "@dulce/lib/enlaces";
import { Cabeza } from "@dulce/components/ui/Basicos";
import { boton } from "@dulce/components/ui/estilos";

export default function NoEncontrada() {
  return (
    <>
      <Cabeza ceja="Ups" titulo="Esta página no existe" bajada="Puede que el enlace esté mal escrito o que la sección haya cambiado de lugar." />
      <Link href="/" className={boton()}>Volver al inicio</Link>
    </>
  );
}
