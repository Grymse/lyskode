export type Vector3Like =
  | Vector3
  | { x: number; y: number; z: number }
  | readonly [number, number, number]
  | ArrayLike<number>;

export class Vector3 {
  static readonly EPSILON = 0.000001;

  x: number;
  y: number;
  z: number;

  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  static create(): Vector3 {
    return new Vector3();
  }

  static fromValues(x: number, y: number, z: number): Vector3 {
    return new Vector3(x, y, z);
  }

  static from(input: Vector3Like): Vector3 {
    return new Vector3().copy(input);
  }

  static random(scale = 1): Vector3 {
    const r = Math.random() * 2.0 * Math.PI;
    const z = Math.random() * 2.0 - 1.0;
    const zScale = Math.sqrt(1.0 - z * z) * scale;
    return new Vector3(Math.cos(r) * zScale, Math.sin(r) * zScale, z * scale);
  }

  clone(): Vector3 {
    return new Vector3(this.x, this.y, this.z);
  }

  toArray(): [number, number, number] {
    return [this.x, this.y, this.z];
  }

  copy(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  set(x: number, y: number, z: number): Vector3 {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }

  squaredLength(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  add(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x += x;
    this.y += y;
    this.z += z;
    return this;
  }

  subtract(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x -= x;
    this.y -= y;
    this.z -= z;
    return this;
  }

  multiply(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x *= x;
    this.y *= y;
    this.z *= z;
    return this;
  }

  divide(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x /= x;
    this.y /= y;
    this.z /= z;
    return this;
  }

  ceil(): Vector3 {
    this.x = Math.ceil(this.x);
    this.y = Math.ceil(this.y);
    this.z = Math.ceil(this.z);
    return this;
  }

  floor(): Vector3 {
    this.x = Math.floor(this.x);
    this.y = Math.floor(this.y);
    this.z = Math.floor(this.z);
    return this;
  }

  min(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x = Math.min(this.x, x);
    this.y = Math.min(this.y, y);
    this.z = Math.min(this.z, z);
    return this;
  }

  max(input: Vector3Like): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x = Math.max(this.x, x);
    this.y = Math.max(this.y, y);
    this.z = Math.max(this.z, z);
    return this;
  }

  round(): Vector3 {
    this.x = symmetricRound(this.x);
    this.y = symmetricRound(this.y);
    this.z = symmetricRound(this.z);
    return this;
  }

  scale(value: number): Vector3 {
    this.x *= value;
    this.y *= value;
    this.z *= value;
    return this;
  }

  scaleAndAdd(input: Vector3Like, scale: number): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x += x * scale;
    this.y += y * scale;
    this.z += z * scale;
    return this;
  }

  distance(input: Vector3Like): number {
    const [x, y, z] = readVec3(input);
    const dx = x - this.x;
    const dy = y - this.y;
    const dz = z - this.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  squaredDistance(input: Vector3Like): number {
    const [x, y, z] = readVec3(input);
    const dx = x - this.x;
    const dy = y - this.y;
    const dz = z - this.z;
    return dx * dx + dy * dy + dz * dz;
  }

  negate(): Vector3 {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return this;
  }

  inverse(): Vector3 {
    this.x = 1 / this.x;
    this.y = 1 / this.y;
    this.z = 1 / this.z;
    return this;
  }

  normalize(): Vector3 {
    let len = this.squaredLength();
    if (len > 0) {
      len = 1 / Math.sqrt(len);
    }
    this.x *= len;
    this.y *= len;
    this.z *= len;
    return this;
  }

  dot(input: Vector3Like): number {
    const [x, y, z] = readVec3(input);
    return this.x * x + this.y * y + this.z * z;
  }

  cross(input: Vector3Like): Vector3 {
    const [bx, by, bz] = readVec3(input);
    const ax = this.x;
    const ay = this.y;
    const az = this.z;
    this.x = ay * bz - az * by;
    this.y = az * bx - ax * bz;
    this.z = ax * by - ay * bx;
    return this;
  }

  lerp(input: Vector3Like, t: number): Vector3 {
    const [x, y, z] = readVec3(input);
    this.x = this.x + t * (x - this.x);
    this.y = this.y + t * (y - this.y);
    this.z = this.z + t * (z - this.z);
    return this;
  }

  slerp(input: Vector3Like, t: number): Vector3 {
    const [x, y, z] = readVec3(input);
    const angle = Math.acos(Math.min(Math.max(this.dot([x, y, z]), -1), 1));
    const sinTotal = Math.sin(angle);
    const ratioA = Math.sin((1 - t) * angle) / sinTotal;
    const ratioB = Math.sin(t * angle) / sinTotal;
    this.x = ratioA * this.x + ratioB * x;
    this.y = ratioA * this.y + ratioB * y;
    this.z = ratioA * this.z + ratioB * z;
    return this;
  }

  hermite(b: Vector3Like, c: Vector3Like, d: Vector3Like, t: number): Vector3 {
    const [bx, by, bz] = readVec3(b);
    const [cx, cy, cz] = readVec3(c);
    const [dx, dy, dz] = readVec3(d);
    const factorTimes2 = t * t;
    const factor1 = factorTimes2 * (2 * t - 3) + 1;
    const factor2 = factorTimes2 * (t - 2) + t;
    const factor3 = factorTimes2 * (t - 1);
    const factor4 = factorTimes2 * (3 - 2 * t);
    this.x = this.x * factor1 + bx * factor2 + cx * factor3 + dx * factor4;
    this.y = this.y * factor1 + by * factor2 + cy * factor3 + dy * factor4;
    this.z = this.z * factor1 + bz * factor2 + cz * factor3 + dz * factor4;
    return this;
  }

  bezier(b: Vector3Like, c: Vector3Like, d: Vector3Like, t: number): Vector3 {
    const [bx, by, bz] = readVec3(b);
    const [cx, cy, cz] = readVec3(c);
    const [dx, dy, dz] = readVec3(d);
    const inverseFactor = 1 - t;
    const inverseFactorTimesTwo = inverseFactor * inverseFactor;
    const factorTimes2 = t * t;
    const factor1 = inverseFactorTimesTwo * inverseFactor;
    const factor2 = 3 * t * inverseFactorTimesTwo;
    const factor3 = 3 * factorTimes2 * inverseFactor;
    const factor4 = factorTimes2 * t;
    this.x = this.x * factor1 + bx * factor2 + cx * factor3 + dx * factor4;
    this.y = this.y * factor1 + by * factor2 + cy * factor3 + dy * factor4;
    this.z = this.z * factor1 + bz * factor2 + cz * factor3 + dz * factor4;
    return this;
  }

  transformMat4(m: ArrayLike<number>): Vector3 {
    const x = this.x;
    const y = this.y;
    const z = this.z;
    let w = readAt(m, 3) * x + readAt(m, 7) * y + readAt(m, 11) * z + readAt(m, 15);
    w = w || 1.0;
    this.x = (readAt(m, 0) * x + readAt(m, 4) * y + readAt(m, 8) * z + readAt(m, 12)) / w;
    this.y = (readAt(m, 1) * x + readAt(m, 5) * y + readAt(m, 9) * z + readAt(m, 13)) / w;
    this.z = (readAt(m, 2) * x + readAt(m, 6) * y + readAt(m, 10) * z + readAt(m, 14)) / w;
    return this;
  }

  transformMat3(m: ArrayLike<number>): Vector3 {
    const x = this.x;
    const y = this.y;
    const z = this.z;
    this.x = x * readAt(m, 0) + y * readAt(m, 3) + z * readAt(m, 6);
    this.y = x * readAt(m, 1) + y * readAt(m, 4) + z * readAt(m, 7);
    this.z = x * readAt(m, 2) + y * readAt(m, 5) + z * readAt(m, 8);
    return this;
  }

  transformQuat(q: ArrayLike<number>): Vector3 {
    const qx = readAt(q, 0);
    const qy = readAt(q, 1);
    const qz = readAt(q, 2);
    const qw = readAt(q, 3);
    const vx = this.x;
    const vy = this.y;
    const vz = this.z;
    let tx = qy * vz - qz * vy;
    let ty = qz * vx - qx * vz;
    let tz = qx * vy - qy * vx;
    tx = tx + tx;
    ty = ty + ty;
    tz = tz + tz;
    this.x = vx + qw * tx + qy * tz - qz * ty;
    this.y = vy + qw * ty + qz * tx - qx * tz;
    this.z = vz + qw * tz + qx * ty - qy * tx;
    return this;
  }

  rotateX(origin: Vector3Like, rad: number): Vector3 {
    const [ox, oy, oz] = readVec3(origin);
    const px = this.x - ox;
    const py = this.y - oy;
    const pz = this.z - oz;
    const ry = py * Math.cos(rad) - pz * Math.sin(rad);
    const rz = py * Math.sin(rad) + pz * Math.cos(rad);
    this.x = px + ox;
    this.y = ry + oy;
    this.z = rz + oz;
    return this;
  }

  rotateY(origin: Vector3Like, rad: number): Vector3 {
    const [ox, oy, oz] = readVec3(origin);
    const px = this.x - ox;
    const py = this.y - oy;
    const pz = this.z - oz;
    const rx = pz * Math.sin(rad) + px * Math.cos(rad);
    const rz = pz * Math.cos(rad) - px * Math.sin(rad);
    this.x = rx + ox;
    this.y = py + oy;
    this.z = rz + oz;
    return this;
  }

  rotateZ(origin: Vector3Like, rad: number): Vector3 {
    const [ox, oy, oz] = readVec3(origin);
    const px = this.x - ox;
    const py = this.y - oy;
    const pz = this.z - oz;
    const rx = px * Math.cos(rad) - py * Math.sin(rad);
    const ry = px * Math.sin(rad) + py * Math.cos(rad);
    this.x = rx + ox;
    this.y = ry + oy;
    this.z = pz + oz;
    return this;
  }

  angle(input: Vector3Like): number {
    const [x, y, z] = readVec3(input);
    const mag = Math.sqrt(this.squaredLength() * (x * x + y * y + z * z));
    const cosine = mag && this.dot([x, y, z]) / mag;
    return Math.acos(Math.min(Math.max(cosine, -1), 1));
  }

  zero(): Vector3 {
    this.x = 0;
    this.y = 0;
    this.z = 0;
    return this;
  }

  exactEquals(input: Vector3Like): boolean {
    const [x, y, z] = readVec3(input);
    return this.x === x && this.y === y && this.z === z;
  }

  equals(input: Vector3Like, epsilon = Vector3.EPSILON): boolean {
    const [x, y, z] = readVec3(input);
    return (
      Math.abs(this.x - x) <= epsilon * Math.max(1.0, Math.abs(this.x), Math.abs(x)) &&
      Math.abs(this.y - y) <= epsilon * Math.max(1.0, Math.abs(this.y), Math.abs(y)) &&
      Math.abs(this.z - z) <= epsilon * Math.max(1.0, Math.abs(this.z), Math.abs(z))
    );
  }

  toString(): string {
    return `Vector3(${this.x}, ${this.y}, ${this.z})`;
  }
}

function readVec3(input: Vector3Like): [number, number, number] {
  if (input instanceof Vector3) {
    return [input.x, input.y, input.z];
  }

  if (typeof input === "object" && input !== null && "x" in input && "y" in input && "z" in input) {
    return [input.x, input.y, input.z];
  }

  return [readAt(input, 0), readAt(input, 1), readAt(input, 2)];
}

function readAt(values: ArrayLike<number>, index: number): number {
  const value = values[index];
  if (value === undefined) {
    throw new RangeError(`Missing vector/matrix component at index ${index}`);
  }
  return value;
}

function symmetricRound(value: number): number {
  const sign = Math.sign(value);
  return sign * Math.round(Math.abs(value));
}
