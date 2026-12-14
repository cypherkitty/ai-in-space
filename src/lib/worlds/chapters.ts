export type Chapter = 'home' | 'lab' | 'call' | 'call/a' | 'call/b';

export function chapterOf(hash:string): Chapter {
  const match = /^#\/(?:mix|s|next)\/\d+(?:\/\d+)?\/(lab|call(?:\/[ab])?)$/.exec(hash);
  return (match?.[1] as Chapter) || 'home';
}

export function chapterPath(chapter: Chapter) {
  return chapter === 'home' ? '' : '/' + chapter;
}
