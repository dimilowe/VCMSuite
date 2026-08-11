const LOREM_WORDS = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");

export function generateLorem(paragraphs: number, sentencesPerParagraph: number, wordsPerSentence: number, random: () => number = Math.random): string {
  const pCount = Math.max(1, Math.min(20, Math.round(paragraphs)));
  const sCount = Math.max(1, Math.min(20, Math.round(sentencesPerParagraph)));
  const wCount = Math.max(3, Math.min(50, Math.round(wordsPerSentence)));
  return Array.from({ length: pCount }, (_, paragraphIndex) =>
    Array.from({ length: sCount }, (_, sentenceIndex) => {
      const words = Array.from({ length: wCount }, (_, wordIndex) => {
        if (paragraphIndex === 0 && sentenceIndex === 0 && wordIndex < 5) return LOREM_WORDS[wordIndex];
        return LOREM_WORDS[Math.floor(random() * LOREM_WORDS.length) % LOREM_WORDS.length];
      });
      const sentence = words.join(" ");
      return `${sentence[0].toUpperCase()}${sentence.slice(1)}.`;
    }).join(" ")
  ).join("\n\n");
}

export function unixTimestampToDate(value: number): Date {
  if (!Number.isFinite(value)) throw new Error("Enter a valid Unix timestamp.");
  const milliseconds = Math.abs(value) < 100_000_000_000 ? value * 1000 : value;
  const date = new Date(milliseconds);
  if (Number.isNaN(date.getTime())) throw new Error("Timestamp is outside the supported date range.");
  return date;
}

export function dateToUnixTimestamp(value: string): number {
  const milliseconds = new Date(value).getTime();
  if (Number.isNaN(milliseconds)) throw new Error("Enter a valid date and time.");
  return Math.floor(milliseconds / 1000);
}
