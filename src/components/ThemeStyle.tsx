import { themeToCssVars } from "@/lib/theme";

export function ThemeStyle() {
  const vars = themeToCssVars();
  const css = `:root{${Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";")}}`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
