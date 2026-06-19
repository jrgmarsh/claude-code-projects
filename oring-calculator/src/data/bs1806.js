// BS 1806 O-ring data - Parker ORD 5700
// All dimensions in mm

export const BS1806_CROSS_SECTIONS = [
  { id: 'W1', label: 'W1 - 1.78mm', nominal: 1.78, tolerance: 0.08 },
  { id: 'W2', label: 'W2 - 2.62mm', nominal: 2.62, tolerance: 0.08 },
  { id: 'W3', label: 'W3 - 3.53mm', nominal: 3.53, tolerance: 0.10 },
  { id: 'W4', label: 'W4 - 5.33mm', nominal: 5.33, tolerance: 0.13 },
  { id: 'W5', label: 'W5 - 6.99mm', nominal: 6.99, tolerance: 0.15 },
];

// BS 1806 nominal bore sizes (O-ring ID) with tolerances
// Grouped by cross section series
export const BS1806_BORE_SIZES = {
  W1: [
    { nominal: 1.24, tol: 0.08 }, { nominal: 1.42, tol: 0.08 }, { nominal: 1.68, tol: 0.08 },
    { nominal: 1.78, tol: 0.08 }, { nominal: 2.06, tol: 0.08 }, { nominal: 2.57, tol: 0.08 },
    { nominal: 2.90, tol: 0.08 }, { nominal: 3.22, tol: 0.08 }, { nominal: 3.63, tol: 0.08 },
    { nominal: 4.09, tol: 0.08 }, { nominal: 4.47, tol: 0.08 }, { nominal: 4.87, tol: 0.08 },
    { nominal: 5.28, tol: 0.08 }, { nominal: 5.66, tol: 0.08 }, { nominal: 6.07, tol: 0.08 },
    { nominal: 6.45, tol: 0.08 }, { nominal: 6.86, tol: 0.08 }, { nominal: 7.24, tol: 0.08 },
    { nominal: 7.65, tol: 0.08 }, { nominal: 8.03, tol: 0.10 }, { nominal: 8.43, tol: 0.10 },
    { nominal: 9.25, tol: 0.10 }, { nominal: 10.08, tol: 0.10 }, { nominal: 10.90, tol: 0.10 },
    { nominal: 11.73, tol: 0.10 }, { nominal: 12.55, tol: 0.10 }, { nominal: 13.38, tol: 0.10 },
    { nominal: 14.20, tol: 0.10 }, { nominal: 15.03, tol: 0.10 }, { nominal: 15.85, tol: 0.13 },
    { nominal: 16.67, tol: 0.13 }, { nominal: 17.50, tol: 0.13 }, { nominal: 18.33, tol: 0.13 },
    { nominal: 19.15, tol: 0.13 }, { nominal: 19.97, tol: 0.13 }, { nominal: 21.62, tol: 0.13 },
    { nominal: 22.45, tol: 0.13 }, { nominal: 23.27, tol: 0.13 }, { nominal: 25.73, tol: 0.13 },
  ],
  W2: [
    { nominal: 2.57, tol: 0.08 }, { nominal: 3.28, tol: 0.08 }, { nominal: 4.09, tol: 0.08 },
    { nominal: 4.87, tol: 0.08 }, { nominal: 5.66, tol: 0.08 }, { nominal: 6.45, tol: 0.08 },
    { nominal: 7.24, tol: 0.08 }, { nominal: 8.03, tol: 0.10 }, { nominal: 8.73, tol: 0.10 },
    { nominal: 9.52, tol: 0.10 }, { nominal: 10.31, tol: 0.10 }, { nominal: 11.10, tol: 0.10 },
    { nominal: 11.89, tol: 0.10 }, { nominal: 12.68, tol: 0.10 }, { nominal: 13.46, tol: 0.10 },
    { nominal: 14.25, tol: 0.10 }, { nominal: 15.04, tol: 0.10 }, { nominal: 15.83, tol: 0.13 },
    { nominal: 16.62, tol: 0.13 }, { nominal: 17.40, tol: 0.13 }, { nominal: 18.19, tol: 0.13 },
    { nominal: 18.98, tol: 0.13 }, { nominal: 20.56, tol: 0.13 }, { nominal: 21.34, tol: 0.13 },
    { nominal: 22.13, tol: 0.13 }, { nominal: 22.92, tol: 0.13 }, { nominal: 23.71, tol: 0.13 },
    { nominal: 25.28, tol: 0.13 }, { nominal: 26.86, tol: 0.13 }, { nominal: 28.43, tol: 0.13 },
    { nominal: 30.01, tol: 0.18 }, { nominal: 31.58, tol: 0.18 }, { nominal: 33.16, tol: 0.18 },
    { nominal: 34.74, tol: 0.18 }, { nominal: 36.31, tol: 0.18 }, { nominal: 37.89, tol: 0.18 },
    { nominal: 39.47, tol: 0.18 }, { nominal: 41.04, tol: 0.18 }, { nominal: 44.20, tol: 0.20 },
    { nominal: 47.35, tol: 0.20 }, { nominal: 50.50, tol: 0.20 }, { nominal: 53.65, tol: 0.20 },
    { nominal: 56.80, tol: 0.20 }, { nominal: 59.95, tol: 0.20 }, { nominal: 63.10, tol: 0.20 },
    { nominal: 66.25, tol: 0.20 }, { nominal: 69.40, tol: 0.20 },
  ],
  W3: [
    { nominal: 6.07, tol: 0.10 }, { nominal: 7.65, tol: 0.10 }, { nominal: 9.25, tol: 0.10 },
    { nominal: 10.82, tol: 0.10 }, { nominal: 12.40, tol: 0.10 }, { nominal: 13.97, tol: 0.10 },
    { nominal: 15.55, tol: 0.13 }, { nominal: 17.13, tol: 0.13 }, { nominal: 18.70, tol: 0.13 },
    { nominal: 20.28, tol: 0.13 }, { nominal: 21.85, tol: 0.13 }, { nominal: 23.43, tol: 0.13 },
    { nominal: 25.00, tol: 0.13 }, { nominal: 26.58, tol: 0.13 }, { nominal: 28.16, tol: 0.13 },
    { nominal: 29.73, tol: 0.18 }, { nominal: 31.31, tol: 0.18 }, { nominal: 32.88, tol: 0.18 },
    { nominal: 34.46, tol: 0.18 }, { nominal: 36.04, tol: 0.18 }, { nominal: 37.61, tol: 0.18 },
    { nominal: 39.19, tol: 0.18 }, { nominal: 40.76, tol: 0.18 }, { nominal: 43.92, tol: 0.20 },
    { nominal: 47.07, tol: 0.20 }, { nominal: 50.22, tol: 0.20 }, { nominal: 53.37, tol: 0.20 },
    { nominal: 56.52, tol: 0.20 }, { nominal: 59.68, tol: 0.20 }, { nominal: 62.83, tol: 0.20 },
    { nominal: 65.98, tol: 0.20 }, { nominal: 69.13, tol: 0.20 }, { nominal: 72.28, tol: 0.23 },
    { nominal: 75.43, tol: 0.23 }, { nominal: 78.58, tol: 0.23 }, { nominal: 81.73, tol: 0.23 },
    { nominal: 84.89, tol: 0.23 }, { nominal: 88.04, tol: 0.23 }, { nominal: 91.19, tol: 0.23 },
    { nominal: 94.34, tol: 0.23 }, { nominal: 97.49, tol: 0.23 }, { nominal: 100.64, tol: 0.23 },
  ],
  W4: [
    { nominal: 24.99, tol: 0.13 }, { nominal: 27.37, tol: 0.13 }, { nominal: 29.74, tol: 0.18 },
    { nominal: 32.11, tol: 0.18 }, { nominal: 34.49, tol: 0.18 }, { nominal: 36.86, tol: 0.18 },
    { nominal: 39.23, tol: 0.18 }, { nominal: 41.61, tol: 0.18 }, { nominal: 43.98, tol: 0.20 },
    { nominal: 47.14, tol: 0.20 }, { nominal: 50.29, tol: 0.20 }, { nominal: 53.44, tol: 0.20 },
    { nominal: 56.59, tol: 0.20 }, { nominal: 59.74, tol: 0.20 }, { nominal: 62.89, tol: 0.20 },
    { nominal: 66.04, tol: 0.20 }, { nominal: 69.19, tol: 0.20 }, { nominal: 72.34, tol: 0.23 },
    { nominal: 75.49, tol: 0.23 }, { nominal: 78.64, tol: 0.23 }, { nominal: 81.79, tol: 0.23 },
    { nominal: 84.94, tol: 0.23 }, { nominal: 88.09, tol: 0.23 }, { nominal: 91.24, tol: 0.23 },
    { nominal: 94.39, tol: 0.23 }, { nominal: 97.54, tol: 0.23 }, { nominal: 100.69, tol: 0.23 },
    { nominal: 107.00, tol: 0.25 }, { nominal: 113.30, tol: 0.25 }, { nominal: 119.60, tol: 0.25 },
    { nominal: 125.90, tol: 0.25 }, { nominal: 132.20, tol: 0.25 }, { nominal: 138.50, tol: 0.25 },
    { nominal: 144.80, tol: 0.25 }, { nominal: 151.10, tol: 0.25 }, { nominal: 157.40, tol: 0.25 },
    { nominal: 163.70, tol: 0.25 }, { nominal: 170.00, tol: 0.25 },
  ],
  W5: [
    { nominal: 75.00, tol: 0.23 }, { nominal: 82.00, tol: 0.23 }, { nominal: 89.00, tol: 0.23 },
    { nominal: 96.00, tol: 0.23 }, { nominal: 103.00, tol: 0.25 }, { nominal: 110.00, tol: 0.25 },
    { nominal: 117.00, tol: 0.25 }, { nominal: 124.00, tol: 0.25 }, { nominal: 131.00, tol: 0.25 },
    { nominal: 138.00, tol: 0.25 }, { nominal: 145.00, tol: 0.25 }, { nominal: 152.00, tol: 0.25 },
    { nominal: 159.00, tol: 0.25 }, { nominal: 166.00, tol: 0.25 }, { nominal: 173.00, tol: 0.25 },
    { nominal: 180.00, tol: 0.25 }, { nominal: 190.00, tol: 0.30 }, { nominal: 200.00, tol: 0.30 },
  ],
};

// Parker ORD 5700 Groove dimensions for BS 1806 O-rings
// Keyed by cross section ID
// glandDepthStatic, glandDepthDynamic, grooveWidth, cornerRadiusMax
// All in mm

export const BS1806_RADIAL_GROOVE = {
  W1: {
    static:  { depthMin: 1.22, depthMax: 1.32, widthMin: 2.16, widthMax: 2.39, radiusMax: 0.25, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 1.27, depthMax: 1.32, widthMin: 2.16, widthMax: 2.39, radiusMax: 0.25, squeezeMin: 8, squeezeMax: 14 },
  },
  W2: {
    static:  { depthMin: 1.83, depthMax: 1.98, widthMin: 3.18, widthMax: 3.43, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 1.98, depthMax: 2.08, widthMin: 3.18, widthMax: 3.43, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 14 },
  },
  W3: {
    static:  { depthMin: 2.46, depthMax: 2.62, widthMin: 4.19, widthMax: 4.57, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 2.57, depthMax: 2.67, widthMin: 4.19, widthMax: 4.57, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 14 },
  },
  W4: {
    static:  { depthMin: 3.63, depthMax: 3.84, widthMin: 6.35, widthMax: 6.86, radiusMax: 0.51, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 3.84, depthMax: 3.94, widthMin: 6.35, widthMax: 6.86, radiusMax: 0.51, squeezeMin: 8, squeezeMax: 14 },
  },
  W5: {
    static:  { depthMin: 4.88, depthMax: 5.08, widthMin: 8.38, widthMax: 8.89, radiusMax: 0.76, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 5.08, depthMax: 5.18, widthMin: 8.38, widthMax: 8.89, radiusMax: 0.76, squeezeMin: 8, squeezeMax: 14 },
  },
};

// Face seal (axial) groove dimensions for BS 1806
export const BS1806_FACE_GROOVE = {
  W1: {
    static: { depthMin: 1.07, depthMax: 1.22, widthMin: 2.39, widthMax: 2.62, radiusMax: 0.25, squeezeMin: 15, squeezeMax: 30 },
  },
  W2: {
    static: { depthMin: 1.63, depthMax: 1.83, widthMin: 3.43, widthMax: 3.81, radiusMax: 0.38, squeezeMin: 15, squeezeMax: 30 },
  },
  W3: {
    static: { depthMin: 2.21, depthMax: 2.46, widthMin: 4.57, widthMax: 5.08, radiusMax: 0.38, squeezeMin: 15, squeezeMax: 30 },
  },
  W4: {
    static: { depthMin: 3.38, depthMax: 3.63, widthMin: 6.86, widthMax: 7.62, radiusMax: 0.51, squeezeMin: 15, squeezeMax: 30 },
  },
  W5: {
    static: { depthMin: 4.57, depthMax: 4.88, widthMin: 9.14, widthMax: 10.16, radiusMax: 0.76, squeezeMin: 15, squeezeMax: 30 },
  },
};

// Surface finish requirements (Ra μm)
export const BS1806_SURFACE_FINISH = {
  radial: {
    dynamic: { bore: 0.4, grooveWalls: 1.6, grooveFloor: 1.6 },
    static:  { bore: 1.6, grooveWalls: 1.6, grooveFloor: 1.6 },
  },
  face: {
    static: { sealFace: 0.8, grooveWalls: 1.6, grooveFloor: 1.6 },
  },
};
