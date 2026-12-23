// Reprova o PR que traz um alerta alto ou crítico que a branch de destino não tem.
// Usa o npm audit, que não depende das opções de segurança do repositório.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const [base, pr = "HEAD"] = process.argv.slice(2);
if (!base) throw new Error("Informe o commit de destino.");

function alertas(commit) {
  const pasta = mkdtempSync(path.join(tmpdir(), "audit-"));
  try {
    for (const arquivo of ["package.json", "package-lock.json"]) {
      const conteudo = execFileSync("git", ["show", `${commit}:${arquivo}`], {
        maxBuffer: 64 * 1024 * 1024,
      });
      writeFileSync(path.join(pasta, arquivo), conteudo);
    }
    // O npm audit sai com erro quando encontra alertas; o que vale é o relatório
    const { stdout } = spawnSync("npm", ["audit", "--json"], {
      cwd: pasta,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
    const { vulnerabilities } = JSON.parse(stdout);
    if (!vulnerabilities) throw new Error(`O npm audit falhou em ${commit}.`);

    const encontrados = new Map();
    for (const { via } of Object.values(vulnerabilities)) {
      for (const alerta of via) {
        if (["high", "critical"].includes(alerta.severity)) {
          encontrados.set(`${alerta.name} ${alerta.url}`, alerta.title);
        }
      }
    }
    return encontrados;
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
}

const antes = alertas(base);
const depois = alertas(pr);
const novos = [...depois].filter(([alerta]) => !antes.has(alerta));

console.log(`Alertas altos ou críticos: ${antes.size} no destino, ${depois.size} no PR.`);
for (const [alerta, titulo] of novos) console.log(`::error::Alerta novo: ${alerta} (${titulo})`);
if (novos.length > 0) process.exit(1);
console.log("Nenhum alerta novo.");
