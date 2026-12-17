/**
 * The story headings print the first line, a line break and an italic last word
 * ("The place" / "comes" + italic "first."). The JSON keeps the plain sentence plus where to break
 * and which words are italic; this splits it back.
 */
export function headingParts(title: string, breakAfter: string, emphasis: string) {
  const rest = title.startsWith(breakAfter) ? title.slice(breakAfter.length).trim() : title;
  const middle = rest.endsWith(emphasis) ? rest.slice(0, rest.length - emphasis.length) : rest;
  return { before: breakAfter, middle, emphasis };
}
