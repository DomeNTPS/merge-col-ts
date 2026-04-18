import { merge } from './merge'

const c1 = [9, 7, 5]   //  max to min
const c2 = [0, 1, 3]       // min(0) to max
const c3 = [2, 4, 6]    // min(0) to max

const result = merge(c1, c2, c3)
console.log('Result:', result)