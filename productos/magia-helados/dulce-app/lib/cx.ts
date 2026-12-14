/** Une clases de Tailwind salteando las vacías: cx("a", cond && "b") */
export const cx = (...clases: (string | false | null | undefined)[]) => clases.filter(Boolean).join(" ");
