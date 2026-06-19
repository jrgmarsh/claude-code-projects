// BS 4518 Metric O-ring data - Parker ORD 5700
// All dimensions in mm

export const BS4518_CROSS_SECTIONS = [
  { id: 'S16', label: '1.6mm', nominal: 1.60, tolerance: 0.08 },
  { id: 'S20', label: '2.0mm', nominal: 2.00, tolerance: 0.08 },
  { id: 'S25', label: '2.5mm', nominal: 2.50, tolerance: 0.09 },
  { id: 'S30', label: '3.0mm', nominal: 3.00, tolerance: 0.10 },
  { id: 'S40', label: '4.0mm', nominal: 4.00, tolerance: 0.11 },
  { id: 'S50', label: '5.0mm', nominal: 5.00, tolerance: 0.13 },
  { id: 'S60', label: '6.0mm', nominal: 6.00, tolerance: 0.15 },
];

// BS 4518 bore sizes (O-ring ID) with tolerances, grouped by cross section
export const BS4518_BORE_SIZES = {
  S16: [
    { nominal: 1.0, tol: 0.10 }, { nominal: 1.5, tol: 0.10 }, { nominal: 2.0, tol: 0.10 },
    { nominal: 2.5, tol: 0.10 }, { nominal: 3.0, tol: 0.10 }, { nominal: 3.5, tol: 0.10 },
    { nominal: 4.0, tol: 0.10 }, { nominal: 4.5, tol: 0.10 }, { nominal: 5.0, tol: 0.10 },
    { nominal: 5.5, tol: 0.10 }, { nominal: 6.0, tol: 0.10 }, { nominal: 6.5, tol: 0.10 },
    { nominal: 7.0, tol: 0.10 }, { nominal: 7.5, tol: 0.10 }, { nominal: 8.0, tol: 0.10 },
    { nominal: 9.0, tol: 0.10 }, { nominal: 10.0, tol: 0.10 }, { nominal: 11.0, tol: 0.10 },
    { nominal: 12.0, tol: 0.10 }, { nominal: 13.0, tol: 0.13 }, { nominal: 14.0, tol: 0.13 },
    { nominal: 15.0, tol: 0.13 }, { nominal: 16.0, tol: 0.13 }, { nominal: 17.0, tol: 0.13 },
    { nominal: 18.0, tol: 0.13 }, { nominal: 19.0, tol: 0.13 }, { nominal: 20.0, tol: 0.13 },
  ],
  S20: [
    { nominal: 2.0, tol: 0.10 }, { nominal: 2.5, tol: 0.10 }, { nominal: 3.0, tol: 0.10 },
    { nominal: 3.5, tol: 0.10 }, { nominal: 4.0, tol: 0.10 }, { nominal: 5.0, tol: 0.10 },
    { nominal: 6.0, tol: 0.10 }, { nominal: 7.0, tol: 0.10 }, { nominal: 8.0, tol: 0.10 },
    { nominal: 9.0, tol: 0.10 }, { nominal: 10.0, tol: 0.10 }, { nominal: 11.0, tol: 0.10 },
    { nominal: 12.0, tol: 0.10 }, { nominal: 13.0, tol: 0.13 }, { nominal: 14.0, tol: 0.13 },
    { nominal: 15.0, tol: 0.13 }, { nominal: 16.0, tol: 0.13 }, { nominal: 17.0, tol: 0.13 },
    { nominal: 18.0, tol: 0.13 }, { nominal: 19.0, tol: 0.13 }, { nominal: 20.0, tol: 0.13 },
    { nominal: 22.0, tol: 0.13 }, { nominal: 24.0, tol: 0.13 }, { nominal: 25.0, tol: 0.13 },
    { nominal: 26.0, tol: 0.13 }, { nominal: 28.0, tol: 0.13 }, { nominal: 30.0, tol: 0.18 },
    { nominal: 32.0, tol: 0.18 }, { nominal: 34.0, tol: 0.18 }, { nominal: 35.0, tol: 0.18 },
    { nominal: 36.0, tol: 0.18 }, { nominal: 38.0, tol: 0.18 }, { nominal: 40.0, tol: 0.18 },
  ],
  S25: [
    { nominal: 4.0, tol: 0.10 }, { nominal: 5.0, tol: 0.10 }, { nominal: 6.0, tol: 0.10 },
    { nominal: 7.0, tol: 0.10 }, { nominal: 8.0, tol: 0.10 }, { nominal: 9.0, tol: 0.10 },
    { nominal: 10.0, tol: 0.10 }, { nominal: 11.0, tol: 0.10 }, { nominal: 12.0, tol: 0.10 },
    { nominal: 13.0, tol: 0.13 }, { nominal: 14.0, tol: 0.13 }, { nominal: 15.0, tol: 0.13 },
    { nominal: 16.0, tol: 0.13 }, { nominal: 17.0, tol: 0.13 }, { nominal: 18.0, tol: 0.13 },
    { nominal: 19.0, tol: 0.13 }, { nominal: 20.0, tol: 0.13 }, { nominal: 22.0, tol: 0.13 },
    { nominal: 24.0, tol: 0.13 }, { nominal: 25.0, tol: 0.13 }, { nominal: 26.0, tol: 0.13 },
    { nominal: 28.0, tol: 0.13 }, { nominal: 30.0, tol: 0.18 }, { nominal: 32.0, tol: 0.18 },
    { nominal: 34.0, tol: 0.18 }, { nominal: 36.0, tol: 0.18 }, { nominal: 38.0, tol: 0.18 },
    { nominal: 40.0, tol: 0.18 }, { nominal: 42.0, tol: 0.18 }, { nominal: 45.0, tol: 0.18 },
    { nominal: 48.0, tol: 0.20 }, { nominal: 50.0, tol: 0.20 }, { nominal: 52.0, tol: 0.20 },
    { nominal: 55.0, tol: 0.20 }, { nominal: 58.0, tol: 0.20 }, { nominal: 60.0, tol: 0.20 },
  ],
  S30: [
    { nominal: 6.0, tol: 0.10 }, { nominal: 7.0, tol: 0.10 }, { nominal: 8.0, tol: 0.10 },
    { nominal: 9.0, tol: 0.10 }, { nominal: 10.0, tol: 0.10 }, { nominal: 11.0, tol: 0.10 },
    { nominal: 12.0, tol: 0.10 }, { nominal: 13.0, tol: 0.13 }, { nominal: 14.0, tol: 0.13 },
    { nominal: 15.0, tol: 0.13 }, { nominal: 16.0, tol: 0.13 }, { nominal: 17.0, tol: 0.13 },
    { nominal: 18.0, tol: 0.13 }, { nominal: 19.0, tol: 0.13 }, { nominal: 20.0, tol: 0.13 },
    { nominal: 22.0, tol: 0.13 }, { nominal: 24.0, tol: 0.13 }, { nominal: 25.0, tol: 0.13 },
    { nominal: 26.0, tol: 0.13 }, { nominal: 28.0, tol: 0.13 }, { nominal: 30.0, tol: 0.18 },
    { nominal: 32.0, tol: 0.18 }, { nominal: 34.0, tol: 0.18 }, { nominal: 36.0, tol: 0.18 },
    { nominal: 38.0, tol: 0.18 }, { nominal: 40.0, tol: 0.18 }, { nominal: 42.0, tol: 0.18 },
    { nominal: 45.0, tol: 0.18 }, { nominal: 48.0, tol: 0.20 }, { nominal: 50.0, tol: 0.20 },
    { nominal: 52.0, tol: 0.20 }, { nominal: 55.0, tol: 0.20 }, { nominal: 58.0, tol: 0.20 },
    { nominal: 60.0, tol: 0.20 }, { nominal: 63.0, tol: 0.20 }, { nominal: 65.0, tol: 0.20 },
    { nominal: 67.0, tol: 0.20 }, { nominal: 70.0, tol: 0.20 }, { nominal: 75.0, tol: 0.23 },
    { nominal: 80.0, tol: 0.23 }, { nominal: 85.0, tol: 0.23 }, { nominal: 90.0, tol: 0.23 },
    { nominal: 95.0, tol: 0.23 }, { nominal: 100.0, tol: 0.23 },
  ],
  S40: [
    { nominal: 10.0, tol: 0.10 }, { nominal: 12.0, tol: 0.10 }, { nominal: 14.0, tol: 0.13 },
    { nominal: 15.0, tol: 0.13 }, { nominal: 16.0, tol: 0.13 }, { nominal: 17.0, tol: 0.13 },
    { nominal: 18.0, tol: 0.13 }, { nominal: 19.0, tol: 0.13 }, { nominal: 20.0, tol: 0.13 },
    { nominal: 22.0, tol: 0.13 }, { nominal: 24.0, tol: 0.13 }, { nominal: 25.0, tol: 0.13 },
    { nominal: 26.0, tol: 0.13 }, { nominal: 28.0, tol: 0.13 }, { nominal: 30.0, tol: 0.18 },
    { nominal: 32.0, tol: 0.18 }, { nominal: 34.0, tol: 0.18 }, { nominal: 35.0, tol: 0.18 },
    { nominal: 36.0, tol: 0.18 }, { nominal: 38.0, tol: 0.18 }, { nominal: 40.0, tol: 0.18 },
    { nominal: 42.0, tol: 0.18 }, { nominal: 45.0, tol: 0.18 }, { nominal: 48.0, tol: 0.20 },
    { nominal: 50.0, tol: 0.20 }, { nominal: 52.0, tol: 0.20 }, { nominal: 55.0, tol: 0.20 },
    { nominal: 58.0, tol: 0.20 }, { nominal: 60.0, tol: 0.20 }, { nominal: 63.0, tol: 0.20 },
    { nominal: 65.0, tol: 0.20 }, { nominal: 67.0, tol: 0.20 }, { nominal: 70.0, tol: 0.20 },
    { nominal: 75.0, tol: 0.23 }, { nominal: 80.0, tol: 0.23 }, { nominal: 85.0, tol: 0.23 },
    { nominal: 90.0, tol: 0.23 }, { nominal: 95.0, tol: 0.23 }, { nominal: 100.0, tol: 0.23 },
    { nominal: 106.0, tol: 0.25 }, { nominal: 112.0, tol: 0.25 }, { nominal: 118.0, tol: 0.25 },
    { nominal: 125.0, tol: 0.25 }, { nominal: 132.0, tol: 0.25 }, { nominal: 140.0, tol: 0.25 },
    { nominal: 150.0, tol: 0.25 }, { nominal: 160.0, tol: 0.30 }, { nominal: 170.0, tol: 0.30 },
    { nominal: 180.0, tol: 0.30 }, { nominal: 190.0, tol: 0.30 }, { nominal: 200.0, tol: 0.30 },
  ],
  S50: [
    { nominal: 20.0, tol: 0.13 }, { nominal: 22.0, tol: 0.13 }, { nominal: 24.0, tol: 0.13 },
    { nominal: 25.0, tol: 0.13 }, { nominal: 26.0, tol: 0.13 }, { nominal: 28.0, tol: 0.13 },
    { nominal: 30.0, tol: 0.18 }, { nominal: 32.0, tol: 0.18 }, { nominal: 34.0, tol: 0.18 },
    { nominal: 36.0, tol: 0.18 }, { nominal: 38.0, tol: 0.18 }, { nominal: 40.0, tol: 0.18 },
    { nominal: 42.0, tol: 0.18 }, { nominal: 45.0, tol: 0.18 }, { nominal: 48.0, tol: 0.20 },
    { nominal: 50.0, tol: 0.20 }, { nominal: 52.0, tol: 0.20 }, { nominal: 55.0, tol: 0.20 },
    { nominal: 58.0, tol: 0.20 }, { nominal: 60.0, tol: 0.20 }, { nominal: 63.0, tol: 0.20 },
    { nominal: 65.0, tol: 0.20 }, { nominal: 67.0, tol: 0.20 }, { nominal: 70.0, tol: 0.20 },
    { nominal: 75.0, tol: 0.23 }, { nominal: 80.0, tol: 0.23 }, { nominal: 85.0, tol: 0.23 },
    { nominal: 90.0, tol: 0.23 }, { nominal: 95.0, tol: 0.23 }, { nominal: 100.0, tol: 0.23 },
    { nominal: 106.0, tol: 0.25 }, { nominal: 112.0, tol: 0.25 }, { nominal: 118.0, tol: 0.25 },
    { nominal: 125.0, tol: 0.25 }, { nominal: 132.0, tol: 0.25 }, { nominal: 140.0, tol: 0.25 },
    { nominal: 150.0, tol: 0.25 }, { nominal: 160.0, tol: 0.30 }, { nominal: 170.0, tol: 0.30 },
    { nominal: 180.0, tol: 0.30 }, { nominal: 190.0, tol: 0.30 }, { nominal: 200.0, tol: 0.30 },
    { nominal: 212.0, tol: 0.30 }, { nominal: 224.0, tol: 0.30 }, { nominal: 236.0, tol: 0.30 },
    { nominal: 250.0, tol: 0.35 },
  ],
  S60: [
    { nominal: 30.0, tol: 0.18 }, { nominal: 32.0, tol: 0.18 }, { nominal: 34.0, tol: 0.18 },
    { nominal: 36.0, tol: 0.18 }, { nominal: 38.0, tol: 0.18 }, { nominal: 40.0, tol: 0.18 },
    { nominal: 42.0, tol: 0.18 }, { nominal: 45.0, tol: 0.18 }, { nominal: 48.0, tol: 0.20 },
    { nominal: 50.0, tol: 0.20 }, { nominal: 52.0, tol: 0.20 }, { nominal: 55.0, tol: 0.20 },
    { nominal: 58.0, tol: 0.20 }, { nominal: 60.0, tol: 0.20 }, { nominal: 63.0, tol: 0.20 },
    { nominal: 65.0, tol: 0.20 }, { nominal: 67.0, tol: 0.20 }, { nominal: 70.0, tol: 0.20 },
    { nominal: 75.0, tol: 0.23 }, { nominal: 80.0, tol: 0.23 }, { nominal: 85.0, tol: 0.23 },
    { nominal: 90.0, tol: 0.23 }, { nominal: 95.0, tol: 0.23 }, { nominal: 100.0, tol: 0.23 },
    { nominal: 106.0, tol: 0.25 }, { nominal: 112.0, tol: 0.25 }, { nominal: 118.0, tol: 0.25 },
    { nominal: 125.0, tol: 0.25 }, { nominal: 132.0, tol: 0.25 }, { nominal: 140.0, tol: 0.25 },
    { nominal: 150.0, tol: 0.25 }, { nominal: 160.0, tol: 0.30 }, { nominal: 170.0, tol: 0.30 },
    { nominal: 180.0, tol: 0.30 }, { nominal: 190.0, tol: 0.30 }, { nominal: 200.0, tol: 0.30 },
    { nominal: 212.0, tol: 0.30 }, { nominal: 224.0, tol: 0.30 }, { nominal: 236.0, tol: 0.30 },
    { nominal: 250.0, tol: 0.35 }, { nominal: 265.0, tol: 0.35 }, { nominal: 280.0, tol: 0.35 },
    { nominal: 300.0, tol: 0.35 },
  ],
};

// Parker ORD 5700 Groove dimensions for BS 4518 O-rings
export const BS4518_RADIAL_GROOVE = {
  S16: {
    static:  { depthMin: 1.07, depthMax: 1.17, widthMin: 1.92, widthMax: 2.16, radiusMax: 0.20, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 1.12, depthMax: 1.19, widthMin: 1.92, widthMax: 2.16, radiusMax: 0.20, squeezeMin: 8, squeezeMax: 14 },
  },
  S20: {
    static:  { depthMin: 1.35, depthMax: 1.50, widthMin: 2.50, widthMax: 2.80, radiusMax: 0.25, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 1.42, depthMax: 1.52, widthMin: 2.50, widthMax: 2.80, radiusMax: 0.25, squeezeMin: 8, squeezeMax: 14 },
  },
  S25: {
    static:  { depthMin: 1.70, depthMax: 1.88, widthMin: 3.10, widthMax: 3.50, radiusMax: 0.30, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 1.78, depthMax: 1.90, widthMin: 3.10, widthMax: 3.50, radiusMax: 0.30, squeezeMin: 8, squeezeMax: 14 },
  },
  S30: {
    static:  { depthMin: 2.10, depthMax: 2.30, widthMin: 3.70, widthMax: 4.20, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 2.18, depthMax: 2.33, widthMin: 3.70, widthMax: 4.20, radiusMax: 0.38, squeezeMin: 8, squeezeMax: 14 },
  },
  S40: {
    static:  { depthMin: 2.90, depthMax: 3.10, widthMin: 5.00, widthMax: 5.60, radiusMax: 0.40, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 3.00, depthMax: 3.15, widthMin: 5.00, widthMax: 5.60, radiusMax: 0.40, squeezeMin: 8, squeezeMax: 14 },
  },
  S50: {
    static:  { depthMin: 3.60, depthMax: 3.85, widthMin: 6.20, widthMax: 7.00, radiusMax: 0.51, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 3.75, depthMax: 3.90, widthMin: 6.20, widthMax: 7.00, radiusMax: 0.51, squeezeMin: 8, squeezeMax: 14 },
  },
  S60: {
    static:  { depthMin: 4.30, depthMax: 4.60, widthMin: 7.50, widthMax: 8.40, radiusMax: 0.64, squeezeMin: 8, squeezeMax: 20 },
    dynamic: { depthMin: 4.50, depthMax: 4.65, widthMin: 7.50, widthMax: 8.40, radiusMax: 0.64, squeezeMin: 8, squeezeMax: 14 },
  },
};

export const BS4518_FACE_GROOVE = {
  S16: {
    static: { depthMin: 0.95, depthMax: 1.07, widthMin: 2.16, widthMax: 2.39, radiusMax: 0.20, squeezeMin: 15, squeezeMax: 30 },
  },
  S20: {
    static: { depthMin: 1.20, depthMax: 1.37, widthMin: 2.70, widthMax: 3.00, radiusMax: 0.25, squeezeMin: 15, squeezeMax: 30 },
  },
  S25: {
    static: { depthMin: 1.52, depthMax: 1.70, widthMin: 3.30, widthMax: 3.80, radiusMax: 0.30, squeezeMin: 15, squeezeMax: 30 },
  },
  S30: {
    static: { depthMin: 1.85, depthMax: 2.10, widthMin: 4.00, widthMax: 4.60, radiusMax: 0.38, squeezeMin: 15, squeezeMax: 30 },
  },
  S40: {
    static: { depthMin: 2.55, depthMax: 2.85, widthMin: 5.30, widthMax: 6.00, radiusMax: 0.40, squeezeMin: 15, squeezeMax: 30 },
  },
  S50: {
    static: { depthMin: 3.20, depthMax: 3.55, widthMin: 6.50, widthMax: 7.50, radiusMax: 0.51, squeezeMin: 15, squeezeMax: 30 },
  },
  S60: {
    static: { depthMin: 3.85, depthMax: 4.25, widthMin: 7.80, widthMax: 9.00, radiusMax: 0.64, squeezeMin: 15, squeezeMax: 30 },
  },
};

export const BS4518_SURFACE_FINISH = {
  radial: {
    dynamic: { bore: 0.4, grooveWalls: 1.6, grooveFloor: 1.6 },
    static:  { bore: 1.6, grooveWalls: 1.6, grooveFloor: 1.6 },
  },
  face: {
    static: { sealFace: 0.8, grooveWalls: 1.6, grooveFloor: 1.6 },
  },
};
