import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { CopydeskHeadline } from "./copydesk.ts";
import { assertGateText } from "./gate.ts";

function artifactDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export async function writeHeadlineArtifact(headline: CopydeskHeadline): Promise<string> {
  const directory = artifactDirectory();
  await mkdir(directory, { recursive: true });

  const artifactPath = join(directory, "entry.txt");
  await writeFile(artifactPath, assertGateText(headline.text), "utf8");
  return artifactPath;
}
