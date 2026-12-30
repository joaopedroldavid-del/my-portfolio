export interface TextPart {
  text: string;
  strong: boolean;
}

const FIGURES = /(\d+(?:[.,]\d+)?%|\d{1,3}(?:[.,]\d{3})+)/;

export function emphasizeFigures(text: string): TextPart[] {
  return text
    .split(FIGURES)
    .map((part, index) => ({ text: part, strong: index % 2 === 1 }))
    .filter((part) => part.text !== '');
}
