"use client";

import { CaseBody, CaseHeader } from "./parts";
import { projectById } from "@/lib/content";

export default function ReelForgeCase() {
  const project = projectById("reelforge");
  return (
    <CaseBody>
      <CaseHeader eyebrow={project.eyebrow} title={project.title} intro={project.summary} />
    </CaseBody>
  );
}
