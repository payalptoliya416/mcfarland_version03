import type SignatureCanvas from "react-signature-canvas";

/**
 * Safely trims transparent whitespace from a canvas element and returns a new canvas.
 * Falls back to the original canvas if trimming fails or image is completely transparent.
 */
export function trimCanvas(canvas: HTMLCanvasElement): HTMLCanvasElement {
  try {
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;

    const width = canvas.width;
    const height = canvas.height;
    if (width <= 0 || height <= 0) return canvas;

    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha > 0) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Canvas is completely empty / transparent
    if (maxX === -1 || maxY === -1) {
      return canvas;
    }

    // Add slight padding around the signature for a cleaner look
    const padding = 8;
    const cropX = Math.max(0, minX - padding);
    const cropY = Math.max(0, minY - padding);
    const cropWidth = Math.min(width - cropX, maxX - minX + 1 + padding * 2);
    const cropHeight = Math.min(height - cropY, maxY - minY + 1 + padding * 2);

    const trimmedCanvas = document.createElement("canvas");
    trimmedCanvas.width = cropWidth;
    trimmedCanvas.height = cropHeight;

    const trimmedCtx = trimmedCanvas.getContext("2d");
    if (!trimmedCtx) return canvas;

    trimmedCtx.drawImage(
      canvas,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
      0,
      0,
      cropWidth,
      cropHeight
    );

    return trimmedCanvas;
  } catch (error) {
    console.error("Failed to trim signature canvas:", error);
    return canvas;
  }
}

/**
 * Safely extracts the trimmed base64 Data URL from a SignatureCanvas instance.
 * Bypasses the faulty `getTrimmedCanvas()` from `react-signature-canvas` which throws
 * `Uncaught TypeError: f is not a function` in production Next.js builds due to ESM/CJS interop.
 */
export function getTrimmedSignatureDataUrl(
  sigCanvas: SignatureCanvas | null | undefined
): string {
  if (!sigCanvas) return "";

  try {
    const rawCanvas =
      typeof sigCanvas.getCanvas === "function"
        ? sigCanvas.getCanvas()
        : null;

    if (rawCanvas instanceof HTMLCanvasElement) {
      const trimmed = trimCanvas(rawCanvas);
      return trimmed.toDataURL("image/png");
    }

    // Fallback if getCanvas is not available
    if (typeof sigCanvas.toDataURL === "function") {
      return sigCanvas.toDataURL("image/png");
    }
  } catch (err) {
    console.error("Error generating trimmed signature data URL:", err);
    try {
      if (typeof sigCanvas.toDataURL === "function") {
        return sigCanvas.toDataURL("image/png");
      }
    } catch {
      // ignore
    }
  }

  return "";
}
