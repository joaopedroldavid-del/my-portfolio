import { CELL_HEIGHT, CELL_WIDTH, CellPaint, Point, Size, glyphAt } from './code-field';

const MIN_ALPHA = 0.03;

function fitCanvas(context: CanvasRenderingContext2D, { width, height }: Size): void {
  const scale = Math.min(window.devicePixelRatio, 2);
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(height * scale);
  if (context.canvas.width === pixelWidth && context.canvas.height === pixelHeight) return;

  context.canvas.width = pixelWidth;
  context.canvas.height = pixelHeight;
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

export function sizeOf(context: CanvasRenderingContext2D): Size {
  return { width: context.canvas.clientWidth, height: context.canvas.clientHeight };
}

export function paintField(
  context: CanvasRenderingContext2D,
  time: number,
  paintOf: (cell: Point) => CellPaint,
): void {
  const size = sizeOf(context);
  fitCanvas(context, size);

  context.clearRect(0, 0, size.width, size.height);
  context.font = "13px 'IBM Plex Mono', monospace";
  context.fillStyle = getComputedStyle(context.canvas).color;

  for (let y = 0; y * CELL_HEIGHT < size.height; y++) {
    for (let x = 0; x * CELL_WIDTH < size.width; x++) {
      const { alpha, dx, dy } = paintOf({ x, y });
      if (alpha < MIN_ALPHA) continue;
      context.globalAlpha = alpha;
      context.fillText(glyphAt({ x, y }, time), x * CELL_WIDTH + dx, (y + 1) * CELL_HEIGHT + dy);
    }
  }
  context.globalAlpha = 1;
}
