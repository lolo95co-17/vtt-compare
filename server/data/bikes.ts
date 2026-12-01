export interface Bike {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: "Trail" | "All-Mountain" | "Enduro" | "Trail court";
  material: string;
  priceEur: number;
  weightKg: number;
  travel: { forkMm: number; rearMm: number };
  wheelSizeIn: number;
  suspension: { fork: string; shock: string; drivetrain: string };
  geometrySizeL: {
    reachMm: number;
    stackMm: number;
    headAngleDeg: number;
    seatAngleDeg: number;
    wheelbaseMm: number;
    chainstayMm: number;
    bbDropMm: number;
    headTubeMm: number;
  };
}

export const BIKES: Bike[] = [
  {
    id: "hightower",
    brand: "Santa Cruz",
    model: "Hightower 3 CC X0 AXS",
    year: 2024,
    category: "Trail",
    material: "Carbone",
    priceEur: 9999,
    weightKg: 13.6,
    travel: { forkMm: 150, rearMm: 145 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Factory Grip2", shock: "Fox Float X", drivetrain: "SRAM X0 Eagle AXS 12v" },
    geometrySizeL: { reachMm: 473, stackMm: 635, headAngleDeg: 64.6, seatAngleDeg: 76.6, wheelbaseMm: 1245, chainstayMm: 437, bbDropMm: 33, headTubeMm: 101 },
  },
  {
    id: "ripmo",
    brand: "Ibis",
    model: "Ripmo V2S XT",
    year: 2024,
    category: "Trail",
    material: "Carbone",
    priceEur: 8499,
    weightKg: 13.5,
    travel: { forkMm: 160, rearMm: 147 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Factory", shock: "Fox Float X", drivetrain: "Shimano XT 12v" },
    geometrySizeL: { reachMm: 474, stackMm: 630, headAngleDeg: 64.9, seatAngleDeg: 77, wheelbaseMm: 1262, chainstayMm: 433, bbDropMm: 35, headTubeMm: 110 },
  },
  {
    id: "sb140",
    brand: "Yeti",
    model: "SB140 C2",
    year: 2024,
    category: "Trail",
    material: "Carbone",
    priceEur: 8590,
    weightKg: 13.9,
    travel: { forkMm: 150, rearMm: 140 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Performance", shock: "Fox Float X", drivetrain: "SRAM GX Eagle 12v" },
    geometrySizeL: { reachMm: 470, stackMm: 624, headAngleDeg: 65.5, seatAngleDeg: 76.9, wheelbaseMm: 1253, chainstayMm: 433, bbDropMm: 33, headTubeMm: 110 },
  },
  {
    id: "stumpjumper-evo",
    brand: "Specialized",
    model: "Stumpjumper EVO Comp",
    year: 2024,
    category: "Trail",
    material: "Aluminium",
    priceEur: 5500,
    weightKg: 14.9,
    travel: { forkMm: 150, rearMm: 140 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Rhythm", shock: "Fox Float X Performance", drivetrain: "SRAM GX Eagle 12v" },
    geometrySizeL: { reachMm: 475, stackMm: 630, headAngleDeg: 64.5, seatAngleDeg: 76.5, wheelbaseMm: 1264, chainstayMm: 438, bbDropMm: 30, headTubeMm: 110 },
  },
  {
    id: "spectral-125",
    brand: "Canyon",
    model: "Spectral 125 CF 9",
    year: 2024,
    category: "Trail court",
    material: "Carbone",
    priceEur: 5999,
    weightKg: 14.2,
    travel: { forkMm: 160, rearMm: 125 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Factory Grip2", shock: "Fox Float X", drivetrain: "Shimano XT/SLX 12v" },
    geometrySizeL: { reachMm: 480, stackMm: 630, headAngleDeg: 64, seatAngleDeg: 78, wheelbaseMm: 1271, chainstayMm: 440, bbDropMm: 22, headTubeMm: 120 },
  },
  {
    id: "fuel-ex",
    brand: "Trek",
    model: "Fuel EX 9.8 GX AXS",
    year: 2024,
    category: "Trail",
    material: "Carbone",
    priceEur: 7699,
    weightKg: 13.9,
    travel: { forkMm: 150, rearMm: 140 },
    wheelSizeIn: 29,
    suspension: { fork: "RockShox Lyrik Ultimate", shock: "RockShox Super Deluxe", drivetrain: "SRAM GX Eagle AXS 12v" },
    geometrySizeL: { reachMm: 475, stackMm: 628, headAngleDeg: 64.5, seatAngleDeg: 76.2, wheelbaseMm: 1260, chainstayMm: 439, bbDropMm: 30, headTubeMm: 115 },
  },
  {
    id: "rallon",
    brand: "Orbea",
    model: "Rallon M10",
    year: 2024,
    category: "Enduro",
    material: "Carbone",
    priceEur: 6499,
    weightKg: 14.8,
    travel: { forkMm: 170, rearMm: 160 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 36 Performance", shock: "Fox Float X Performance", drivetrain: "Shimano XT/SLX 12v" },
    geometrySizeL: { reachMm: 476, stackMm: 628, headAngleDeg: 63.5, seatAngleDeg: 77, wheelbaseMm: 1283, chainstayMm: 440, bbDropMm: 27, headTubeMm: 110 },
  },
  {
    id: "meta-am",
    brand: "Commencal",
    model: "Meta AM 29 Origin",
    year: 2024,
    category: "Enduro",
    material: "Aluminium",
    priceEur: 4199,
    weightKg: 15.5,
    travel: { forkMm: 170, rearMm: 160 },
    wheelSizeIn: 29,
    suspension: { fork: "RockShox ZEB Base", shock: "RockShox Super Deluxe Select", drivetrain: "Shimano Deore 12v" },
    geometrySizeL: { reachMm: 475, stackMm: 634, headAngleDeg: 63.7, seatAngleDeg: 77.5, wheelbaseMm: 1287, chainstayMm: 442, bbDropMm: 25, headTubeMm: 110 },
  },
  {
    id: "torque",
    brand: "YT Industries",
    model: "Torque 29 CF Core 4",
    year: 2024,
    category: "Enduro",
    material: "Carbone",
    priceEur: 6499,
    weightKg: 14.6,
    travel: { forkMm: 170, rearMm: 165 },
    wheelSizeIn: 29,
    suspension: { fork: "RockShox ZEB Ultimate", shock: "RockShox Super Deluxe Ultimate", drivetrain: "SRAM GX Eagle 12v" },
    geometrySizeL: { reachMm: 479, stackMm: 632, headAngleDeg: 63.5, seatAngleDeg: 77.9, wheelbaseMm: 1285, chainstayMm: 437, bbDropMm: 27, headTubeMm: 110 },
  },
  {
    id: "spur",
    brand: "Transitions",
    model: "Spur GX",
    year: 2024,
    category: "Trail court",
    material: "Carbone",
    priceEur: 7299,
    weightKg: 12.7,
    travel: { forkMm: 130, rearMm: 120 },
    wheelSizeIn: 29,
    suspension: { fork: "Fox 34 Performance Elite", shock: "Fox Float DPS", drivetrain: "SRAM GX Eagle 12v" },
    geometrySizeL: { reachMm: 480, stackMm: 619, headAngleDeg: 65.5, seatAngleDeg: 77.5, wheelbaseMm: 1225, chainstayMm: 432, bbDropMm: 32, headTubeMm: 100 },
  },
];
