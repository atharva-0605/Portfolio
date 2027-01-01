import * as THREE from "three";
import type { ProjectItem } from "@/data/projects";

export const PROJECT_ACCENTS: Record<ProjectItem["slug"], string> = {
  documind: "#4F46E5", // Indigo
  datalyze: "#059669", // Emerald
  driveguard: "#2563EB", // Cobalt blue
  suvidha: "#D97706", // Amber gold
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function finalizeTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a crisp, strictly typographic light-theme monitor display
 * containing ONLY verified project metadata (no fabricated dashboards).
 */
export function createMonitorTexture(project: ProjectItem): THREE.CanvasTexture {
  const width = 1024;
  const height = 600;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finalizeTexture(canvas);

  const accent = PROJECT_ACCENTS[project.slug] ?? "#4F46E5";

  // Soft studio-white display canvas
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#FFFFFF");
  bg.addColorStop(0.6, "#F8FAFC");
  bg.addColorStop(1, "#EEF2FF");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle corner atmospheric glow
  const glow = ctx.createRadialGradient(width - 110, 80, 10, width - 110, 80, 340);
  glow.addColorStop(0, "rgba(224, 242, 254, 0.85)");
  glow.addColorStop(1, "rgba(248, 250, 252, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Top studio chrome bar
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.fillRect(0, 0, width, 64);
  ctx.fillStyle = "#E2E8F0";
  ctx.fillRect(0, 64, width, 1.5);

  // Window control dots
  const dotColors = ["#CBD5E1", "#CBD5E1", accent];
  dotColors.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(36 + i * 20, 32, 6, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Bar label
  ctx.font = '600 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = "#64748B";
  ctx.textBaseline = "middle";
  ctx.fillText("AP DEVELOPER STUDIO", 112, 32);

  // Domain pill (right side of top bar)
  const domainText = project.domain.toUpperCase();
  ctx.font = '600 16px "JetBrains Mono", ui-monospace, monospace';
  const domainW = ctx.measureText(domainText).width + 36;
  drawRoundedRect(ctx, width - domainW - 32, 16, domainW, 32, 16);
  ctx.fillStyle = "#EEF2FF";
  ctx.fill();
  ctx.strokeStyle = "rgba(79, 70, 229, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.fillText(domainText, width - domainW - 14, 33);

  // Accent bar
  drawRoundedRect(ctx, 56, 114, 52, 6, 3);
  ctx.fillStyle = accent;
  ctx.fill();

  // Verified Project Title
  ctx.font = '700 84px "Space Grotesk", "Inter", system-ui, sans-serif';
  ctx.fillStyle = "#0F172A";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(project.title, 54, 212);

  // Verified Subtitle
  ctx.font = '500 32px "Inter", system-ui, sans-serif';
  ctx.fillStyle = "#475569";
  ctx.fillText(project.subtitle, 56, 260);

  // Verified Metric Card (only if real qualified metric exists)
  let stackY = 340;
  if (project.metrics.length > 0) {
    const metric = project.metrics[0];
    drawRoundedRect(ctx, 56, 294, width - 112, 84, 18);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "rgba(79, 70, 229, 0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '700 38px "Space Grotesk", "Inter", system-ui, sans-serif';
    ctx.fillStyle = accent;
    ctx.textBaseline = "middle";
    ctx.fillText(metric.value, 82, 336);

    const valW = ctx.measureText(metric.value).width;
    ctx.font = '600 24px "Inter", system-ui, sans-serif';
    ctx.fillStyle = "#0F172A";
    ctx.fillText(metric.label, 82 + valW + 18, 326);

    ctx.font = '400 18px "Inter", system-ui, sans-serif';
    ctx.fillStyle = "#64748B";
    ctx.fillText(metric.qualification, 82 + valW + 18, 356);
    stackY = 416;
  } else {
    // Clean verified scope card when no numeric metric is attached
    drawRoundedRect(ctx, 56, 294, width - 112, 84, 18);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#E2E8F0";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '600 24px "Inter", system-ui, sans-serif';
    ctx.fillStyle = "#0F172A";
    ctx.textBaseline = "middle";
    ctx.fillText("Workspace-isolated analytics & RBAC", 82, 326);
    ctx.font = '400 18px "Inter", system-ui, sans-serif';
    ctx.fillStyle = "#64748B";
    ctx.fillText("Offline HTML exports · Cross-filtering · Conversational AI", 82, 356);
    stackY = 416;
  }

  // Verified Tech Stack Pills
  ctx.font = '500 20px "JetBrains Mono", ui-monospace, monospace';
  let pillX = 56;
  let pillY = stackY;
  const maxRight = width - 56;

  for (const tech of project.stack.slice(0, 8)) {
    const pillW = ctx.measureText(tech).width + 34;
    if (pillX + pillW > maxRight) {
      pillX = 56;
      pillY += 50;
    }
    drawRoundedRect(ctx, pillX, pillY, pillW, 38, 12);
    ctx.fillStyle = "#F1F5F9";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.fillStyle = "#1E293B";
    ctx.textBaseline = "middle";
    ctx.fillText(tech, pillX + 17, pillY + 20);
    pillX += pillW + 12;
  }

  // Footer repo bar
  ctx.fillStyle = "#E2E8F0";
  ctx.fillRect(56, height - 62, width - 112, 1.5);
  ctx.font = '500 18px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = "#64748B";
  ctx.textBaseline = "middle";
  const repoSlug = project.githubUrl.replace("https://github.com/", "");
  ctx.fillText(`github.com/${repoSlug}`, 56, height - 32);

  ctx.textAlign = "right";
  ctx.fillStyle = accent;
  ctx.fillText(project.liveLabel.toUpperCase(), width - 56, height - 32);
  ctx.textAlign = "left";

  return finalizeTexture(canvas);
}

/**
 * Generates a minimal typographic stack sheet for the secondary laptop screen.
 */
export function createLaptopTexture(project: ProjectItem): THREE.CanvasTexture {
  const width = 512;
  const height = 320;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finalizeTexture(canvas);

  const accent = PROJECT_ACCENTS[project.slug] ?? "#4F46E5";

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#F1F5F9";
  ctx.fillRect(0, 0, width, 46);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 46, width, 3);

  ctx.font = '600 16px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = "#334155";
  ctx.textBaseline = "middle";
  ctx.fillText(`STACK // ${project.title.toUpperCase()}`, 24, 24);

  ctx.font = '500 19px "JetBrains Mono", ui-monospace, monospace';
  project.stack.slice(0, 6).forEach((tech, idx) => {
    const y = 84 + idx * 34;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(30, y, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0F172A";
    ctx.fillText(tech, 46, y + 1);
  });

  ctx.font = '400 13px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = "#94A3B8";
  ctx.fillText("atharva-0605 · verified", 24, height - 20);

  return finalizeTexture(canvas);
}

/**
 * Generates crisp minimal glass floating panel textures with verified metadata.
 */
export function createPanelTexture(
  eyebrow: string,
  headline: string,
  caption: string,
  accent: string,
): THREE.CanvasTexture {
  const width = 512;
  const height = 220;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return finalizeTexture(canvas);

  // Translucent-feeling frosted light gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "rgba(255, 255, 255, 0.96)");
  bg.addColorStop(1, "rgba(238, 242, 255, 0.92)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Accent top edge
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, width, 6);

  ctx.textBaseline = "middle";
  ctx.font = '600 19px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = accent;
  ctx.fillText(eyebrow.toUpperCase(), 32, 52);

  ctx.font = '700 44px "Space Grotesk", "Inter", system-ui, sans-serif';
  ctx.fillStyle = "#0F172A";
  ctx.fillText(headline, 32, 114);

  ctx.font = '500 21px "Inter", system-ui, sans-serif';
  ctx.fillStyle = "#475569";
  ctx.fillText(caption, 32, 168);

  return finalizeTexture(canvas);
}
