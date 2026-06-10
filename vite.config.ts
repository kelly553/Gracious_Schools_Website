import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const root = dirname(fileURLToPath(import.meta.url));

function copySchoolAssets(): Plugin {
  return {
    name: "copy-school-assets",
    buildStart() {
      const publicDir = join(root, "public");
      mkdirSync(publicDir, { recursive: true });

      const copies: { from: string; to: string }[] = [
        { from: join(root, "school image.png"), to: join(publicDir, "school-image.png") },
        { from: join(root, "student.png"), to: join(publicDir, "student.png") },
        { from: join(root, "students.png"), to: join(publicDir, "students.png") },
        { from: join(root, "classroom.jpg"), to: join(publicDir, "classroom.jpg") },
        { from: join(root, "ground.jpg"), to: join(publicDir, "ground.jpg") },
        { from: join(root, "grounds.png"), to: join(publicDir, "grounds.png") },
        { from: join(root, "sport.png"), to: join(publicDir, "sport.png") },
        { from: join(root, "bus.png"), to: join(publicDir, "bus.png") },
        { from: join(root, "map.png"), to: join(publicDir, "map.png") },
        { from: join(root, "learning.png"), to: join(publicDir, "learning.png") },
        { from: join(root, "logo.png"), to: join(publicDir, "logo.png") },
        { from: join(homedir(), "Downloads", "logo.png"), to: join(publicDir, "logo.png") },
        { from: join(homedir(), "Downloads", "logo.png"), to: join(root, "logo.png") },
      ];

      for (const { from, to } of copies) {
        if (existsSync(from)) {
          copyFileSync(from, to);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [copySchoolAssets(), react()],
  server: {
    headers: {
      "Cache-Control": "no-store",
    },
  },
});
