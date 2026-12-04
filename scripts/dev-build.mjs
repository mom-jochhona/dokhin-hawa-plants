import { execFileSync } from "node:child_process";

execFileSync("npm", ["run", "build:demo"], {
  stdio: "inherit",
});

execFileSync("npx", ["browser-sync", "reload"], {
  stdio: "inherit",
});
