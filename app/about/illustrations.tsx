import Image from "next/image";
import styles from "./about.module.css";

type Mark = "forms" | "connect" | "calendar" | "growth" | "report" | "message";

const scenes = {
  community: "school-office",
  workflow: "school-records",
  campus: "school-campus",
  people: "school-community",
  trust: "school-records",
} as const;

export function AboutArt({ scene, label }: { scene: keyof typeof scenes; label?: string }) {
  return (
    <div className={styles.editorialArt}>
      <Image
        src={`/images/about-${scenes[scene]}.jpg`}
        alt={label ?? ""}
        fill
        preload={scene === "community"}
        sizes="(max-width: 780px) 91vw, 46vw"
      />
    </div>
  );
}

export function AboutMark({ kind }: { kind: Mark }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke="#16392A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#E2ECDA" stroke="none" d="M10 46C6 23 34 8 63 9c32 1 47 17 45 41-2 21-25 33-54 31C25 79 13 66 10 46Z" />
      {kind === "forms" && <><path fill="#fff" d="M27 28h51v46H27z" /><path fill="#8DBB94" d="M43 16h51v46H43z" /><path d="M54 29h28M54 40h28M54 51h18" /></>}
      {kind === "connect" && <><path d="M33 33l53 1-24 33Z" /><circle cx="33" cy="32" r="13" fill="#fff" /><circle cx="86" cy="33" r="13" fill="#8DBB94" /><circle cx="62" cy="68" r="13" fill="#B5CDB0" /></>}
      {kind === "calendar" && <><rect x="29" y="23" width="62" height="50" rx="7" fill="#fff" /><path d="M29 37h62M45 17v13m30-13v13" /><path stroke="#246749" d="m47 54 9 8 17-16" /></>}
      {kind === "growth" && <><path d="M27 67h66M34 67V51h14v16m9 0V40h14v27m9 0V23h14v44" fill="#8DBB94" /><path d="m31 36 21-13 13 3 15-15" /></>}
      {kind === "report" && <><rect x="27" y="18" width="65" height="57" rx="7" fill="#fff" /><path d="M39 33h37m-37 9h22" /><path fill="#8DBB94" d="M39 64l15-13 11 5 15-15v23Z" /></>}
      {kind === "message" && <><path fill="#8DBB94" d="M49 22h51v38H86v11L72 60H49Z" /><path fill="#fff" d="M22 37h61v36H51L36 84V73H22Z" /><path d="M34 50h36m-36 11h23" /></>}
    </svg>
  );
}
