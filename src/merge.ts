export function merge(
  col1: number[],
  col2: number[],
  col3: number[],
): number[] {
  const result: number[] = [];

  let i1 = col1.length - 1; 
  let i2 = 0; 
  let i3 = 0; 

  while (i1 >= 0 || i2 < col2.length || i3 < col3.length) {
    const v1 = i1 >= 0 ? col1[i1] : Infinity;
    const v2 = i2 < col2.length ? col2[i2] : Infinity;
    const v3 = i3 < col3.length ? col3[i3] : Infinity;

    if (v1 <= v2 && v1 <= v3) {
      result.push(v1);
      i1--;
    } else if (v2 <= v1 && v2 <= v3) {
      result.push(v2);
      i2++;
    } else {
      result.push(v3);
      i3++;
    }
  }

  return result;
}
