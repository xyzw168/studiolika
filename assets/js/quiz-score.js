export function score(answers, key) {
  if (!key.length) return 0;
  return Math.round(key.filter((k, i) => answers[i] === k).length / key.length * 100);
}
