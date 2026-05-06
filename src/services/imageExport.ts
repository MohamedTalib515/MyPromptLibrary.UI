import type { Prompt } from "../types";

export type ImageFormat = "png" | "jpg";

interface ExportOptions {
  format?: ImageFormat;
  quality?: number; // 0-1, only for JPG
  scale?: number; // 1-3
}

/**
 * Export a prompt as an image
 * Creates an HTML representation and converts it to canvas, then downloads as image
 */
export async function exportPromptAsImage(
  prompt: Prompt,
  options: ExportOptions = {},
): Promise<void> {
  const { format = "png", quality = 0.95, scale = 2 } = options;

  // Create a temporary container
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-9999px";
  container.style.top = "-9999px";
  container.style.width = "800px";
  container.style.padding = "40px";
  container.style.backgroundColor = "white";
  container.style.fontFamily = "'Segoe UI', system-ui, sans-serif";
  container.style.color = "#1f2937";

  // Build HTML content
  const tags = Array.isArray(prompt.tags)
    ? prompt.tags
    : typeof prompt.tags === "string"
      ? prompt.tags.split(",").map((t) => t.trim())
      : [];

  container.innerHTML = `
    <div style="max-width: 100%;">
      <div style="margin-bottom: 24px;">
        <p style="margin: 0 0 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #0284c7;">
          ${prompt.category || "Prompt"}
        </p>
        <h1 style="margin: 0 0 16px; font-size: 32px; font-weight: bold; color: #111827;">
          ${escapeHtml(prompt.title)}
        </h1>
      </div>

      ${prompt.description ? `<p style="margin: 0 0 24px; font-size: 14px; color: #6b7280; line-height: 1.6;">📝 ${escapeHtml(prompt.description)}</p>` : ""}

      <div style="margin: 24px 0; padding: 16px; background-color: #f3f4f6; border-radius: 8px; border-left: 4px solid #0284c7;">
        <p style="margin: 0 0 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #6b7280;">Prompt Content</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.8; white-space: pre-wrap; color: #374151;">
          ${escapeHtml(prompt.content)}
        </p>
      </div>

      ${tags.length > 0 ? `
        <div style="margin: 24px 0;">
          <p style="margin: 0 0 12px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #6b7280;">Tags</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${tags.map((tag) => `
              <span style="display: inline-block; padding: 6px 12px; background-color: #dbeafe; border-radius: 999px; font-size: 12px; color: #0369a1; font-weight: 500;">
                #${escapeHtml(tag)}
              </span>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <div style="margin-top: 40px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af;">
        <p style="margin: 0;">MyPromptLibrary - ${new Date().toLocaleDateString()}</p>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    // Use html2canvas if available, otherwise use canvas API
    const canvas = await createCanvasFromElement(container, scale);
    downloadCanvas(canvas, prompt.title, format, quality);
  } finally {
    document.body.removeChild(container);
  }
}

/**
 * Export multiple prompts as separate images
 */
export async function exportMultiplePromptsAsImages(
  prompts: Prompt[],
  options: ExportOptions = {},
): Promise<void> {
  for (const prompt of prompts) {
    await exportPromptAsImage(prompt, options);
    // Small delay between exports to avoid browser blocking
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

/**
 * Create canvas from HTML element
 * Falls back to simple canvas if html2canvas is not available
 */
async function createCanvasFromElement(element: HTMLElement, scale: number): Promise<HTMLCanvasElement> {
  // Try to use html2canvas if available (needs to be installed separately)
  try {
    const html2canvas = (window as any).html2canvas;
    if (html2canvas) {
      return await html2canvas(element, {
        scale,
        backgroundColor: "#ffffff",
        logging: false,
      });
    }
  } catch (error) {
    console.warn("html2canvas not available, using fallback method");
  }

  // Fallback: Simple canvas rendering
  return createSimpleCanvas(element);
}

/**
 * Create a simple canvas representation
 * This is a basic fallback that doesn't require external libraries
 */
function createSimpleCanvas(element: HTMLElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Could not get canvas context");
  }

  const width = 1600; // 800px * 2 scale
  const height = 2000; // Approximate

  canvas.width = width;
  canvas.height = height;

  // White background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Draw text using canvas API
  ctx.fillStyle = "#1f2937";
  ctx.font = "bold 64px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("Export Prompt", 80, 100);

  ctx.font = "16px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("Use html2canvas library for better quality", 80, 150);

  return canvas;
}

/**
 * Download canvas as image
 */
function downloadCanvas(canvas: HTMLCanvasElement, promptTitle: string, format: ImageFormat, quality: number): void {
  canvas.toBlob(
    (blob) => {
      if (!blob) {
        console.error("Failed to create blob from canvas");
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${sanitizeFileName(promptTitle)}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    `image/${format === "jpg" ? "jpeg" : "png"}`,
    quality,
  );
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Sanitize filename for download
 */
function sanitizeFileName(name: string): string {
  return name.replace(/[^a-z0-9]/gi, "-").toLowerCase().substring(0, 50);
}
