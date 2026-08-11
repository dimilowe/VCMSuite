const sentences = (text: string) => text.trim().match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(value => value.trim()).filter(Boolean) ?? [];
const words = (text: string) => text.toLowerCase().match(/[a-z']+/g) ?? [];
const stop = new Set("the a an and or but to of in on for with is are was were be been it this that as at by from your you we our they their".split(" "));

export function fixBasicGrammar(text: string) {
  let result = text.trim().replace(/[ \t]+/g, " ").replace(/\s+([,.;!?])/g, "$1").replace(/([,.;!?])(\S)/g, "$1 $2");
  result = result.replace(/\b([A-Za-z']+)\s+\1\b/gi, "$1").replace(/\bi\b/g, "I");
  return result.replace(/(^|[.!?]\s+)([a-z])/g, (_, prefix: string, letter: string) => prefix + letter.toUpperCase());
}

export function extractiveSummary(text: string, ratio = 0.35) {
  const items = sentences(text); if (items.length <= 2) return items.join(" ");
  const frequency = new Map<string, number>();
  words(text).filter(word => word.length > 2 && !stop.has(word)).forEach(word => frequency.set(word, (frequency.get(word) ?? 0) + 1));
  const keep = Math.max(1, Math.min(items.length, Math.round(items.length * ratio)));
  return items.map((sentence, index) => ({ sentence, index, score: words(sentence).reduce((sum, word) => sum + (frequency.get(word) ?? 0), 0) / Math.max(1, words(sentence).length) })).sort((a, b) => b.score - a.score).slice(0, keep).sort((a, b) => a.index - b.index).map(item => item.sentence).join(" ");
}

export function analyzeTone(text: string) {
  const tokens = words(text); const sentenceCount = Math.max(1, sentences(text).length);
  const count = (list: string[]) => tokens.filter(word => list.includes(word)).length;
  const positive = count(["good", "great", "help", "helpful", "benefit", "improve", "success", "easy", "welcome", "thank"]);
  const negative = count(["bad", "fail", "failure", "risk", "problem", "difficult", "never", "wrong", "hate", "poor"]);
  const formal = count(["therefore", "however", "furthermore", "consequently", "regarding", "accordingly"]);
  const direct = count(["you", "your", "do", "start", "choose", "make", "use"]);
  return { words: tokens.length, sentences: sentenceCount, averageSentenceWords: Math.round(tokens.length / sentenceCount), sentiment: positive > negative ? "positive" : negative > positive ? "critical" : "neutral", formality: formal >= 2 ? "formal" : formal === 1 ? "balanced" : "conversational", directness: direct >= Math.max(2, sentenceCount) ? "direct" : "indirect" };
}

const simpler: Record<string,string> = { utilize:"use", approximately:"about", demonstrate:"show", assistance:"help", commence:"start", terminate:"end", numerous:"many", individuals:"people", purchase:"buy", sufficient:"enough", additional:"more", consequently:"so", nevertheless:"but", obtain:"get", require:"need" };
export function simplifyText(text:string){let result=fixBasicGrammar(text.replace(/;\s*/g,". "));for(const[word,replacement]of Object.entries(simpler))result=result.replace(new RegExp(`\\b${word}\\b`,"gi"),match=>match===match.toUpperCase()?replacement.toUpperCase():match[0]===match[0].toUpperCase()?replacement[0].toUpperCase()+replacement.slice(1):replacement);return result}
export function paragraphEndings(text:string){const clean=text.trim();if(!clean)return[];const tokens=words(clean).filter(word=>word.length>3&&!stop.has(word));const topic=tokens.slice(-4).join(" ")||"this idea";return [`In short, ${topic} matters because it connects the main idea to a clear next step.`,`The next step is to test this point with a specific example and see whether the evidence supports it.`,`Taken together, these details show why ${topic} deserves careful attention rather than a quick assumption.`,`This leads to a practical question: what should change once we understand ${topic}?`]}
