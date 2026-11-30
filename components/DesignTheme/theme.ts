import styles from "./DesignTheme.module.scss";

// Static export: this value is resolved at build time. Missing value deliberately retains the approved original.
export function designThemeClass(): string {
  const theme = process.env.MIURAYA_DESIGN ?? "original";
  switch (theme) {
    case "original": return "";
    case "A": return styles.themeA;
    case "B": return styles.themeB;
    default: throw new Error("MIURAYA_DESIGN must be original, A, or B");
  }
}
