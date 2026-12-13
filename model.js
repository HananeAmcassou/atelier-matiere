function selectRegion(pixels, w, h, start, threshold) {
  // Étape 2 : renvoyer un Uint8Array binaire de taille w*h.
  const mask = new Uint8Array(w * h);
  const file = [];
  file.push(start);
  mask[start] = 1
  const r0 = pixels[4 * start];
  const g0 = pixels[4 * start + 1];
  const b0 = pixels[4 * start + 2];
  while (file.length > 0) {
    const i = file.shift();
    const y = Math.floor(i / w)
    const x = i % w

    const voisins = [];
    if (x > 0) voisins.push(i - 1);
    if (x < w - 1) voisins.push(i + 1);
    if (y > 0) voisins.push(i - w);
    if (y < h - 1) voisins.push(i + w);

    for (const j of voisins) {
      if (mask[j] === 0) {
        const r = pixels[4 * j];
        const g = pixels[4 * j + 1];
        const b = pixels[4 * j + 2];
        const d = Math.sqrt((r - r0) ** 2 + (g - g0) ** 2 + (b - b0) ** 2);
        if (d <= threshold) {
          mask[j] = 1;
          file.push(j);
        }
      }
    }
  }
  return mask;
}

function composite(source, candidate, mask) {
  const result = new Uint8ClampedArray(source);

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === 1) {
      result[4 * i] = candidate[4 * i];
      result[4 * i + 1] = candidate[4 * i + 1];
      result[4 * i + 2] = candidate[4 * i + 2];
    }
  }
  return result;
}

function overlap(predicted, expected) {
  // Étape 4 : calculer intersection / union.
  let inter = 0;  
  let union = 0;
  for (let i = 0; i < predicted.length; i++) {
    if (predicted[i] === 1 || expected[i] === 1) {
      union++;
      if (predicted[i] === 1 && expected[i] === 1) {
        inter++;
      }
    }
  }
  if (union === 0) return 1;
  return inter / union;
}
