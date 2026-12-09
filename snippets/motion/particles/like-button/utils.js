export function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function range(count) {
  return Array.from({ length: count }, (_, index) => index);
}
