const DB = {
  pipa: [
    { nps: '1/2"', nama: 'Pipa 1/2" Sch 40 (OD 21.3mm)', kg: 1.27, m2: 0.067 },
    { nps: '3/4"', nama: 'Pipa 3/4" Sch 40 (OD 26.7mm)', kg: 1.69, m2: 0.084 },
    { nps: '1"', nama: 'Pipa 1" Sch 40 (OD 33.4mm)', kg: 2.50, m2: 0.105 },
    { nps: '1.5"', nama: 'Pipa 1.5" Sch 40 (OD 48.3mm)', kg: 4.05, m2: 0.152 },
    { nps: '2"', nama: 'Pipa 2" Sch 40 (OD 60.3mm)', kg: 5.44, m2: 0.189 },
    { nps: '3"', nama: 'Pipa 3" Sch 40 (OD 88.9mm)', kg: 11.29, m2: 0.279 },
    { nps: '4"', nama: 'Pipa 4" Sch 40 (OD 114.3mm)', kg: 16.07, m2: 0.359 },
    { nps: '6"', nama: 'Pipa 6" Sch 40 (OD 168.3mm)', kg: 28.26, m2: 0.529 },
    { nps: '8"', nama: 'Pipa 8" Sch 40 (OD 219.1mm)', kg: 42.55, m2: 0.688 },
    { nps: '10"', nama: 'Pipa 10" Sch 40 (OD 273.1mm)', kg: 60.31, m2: 0.858 },
    { nps: '12"', nama: 'Pipa 12" Sch 40 (OD 323.9mm)', kg: 79.73, m2: 1.018 },
    { nps: '14"', nama: 'Pipa 14" Sch 40 (OD 355.6mm)', kg: 94.55, m2: 1.117 },
    { nps: '16"', nama: 'Pipa 16" Sch 40 (OD 406.4mm)', kg: 123.30, m2: 1.277 },
    { nps: '18"', nama: 'Pipa 18" Sch 40 (OD 457.0mm)', kg: 155.80, m2: 1.436 },
    { nps: '20"', nama: 'Pipa 20" Sch 40 (OD 508.0mm)', kg: 183.42, m2: 1.596 },
    { nps: '24"', nama: 'Pipa 24" Sch 40 (OD 610.0mm)', kg: 254.95, m2: 1.916 },
    { nps: '30" Std', nama: 'Pipa 30" Std (OD 762.0mm | t 9.53mm)', kg: 176.84, m2: 2.394 },
    { nps: '36" Sch 40', nama: 'Pipa 36" Sch 40 (OD 914.0mm | t 19.05mm)', kg: 420.42, m2: 2.871 },
    { nps: '40" Std', nama: 'Pipa 40" Std (OD 1016.0mm | t 9.53mm)', kg: 236.53, m2: 3.192 },
    { nps: '42" Std', nama: 'Pipa 42" Std (OD 1067.0mm | t 9.53mm)', kg: 248.52, m2: 3.352 },
    { nps: '48" Std', nama: 'Pipa 48" Std (OD 1219.0mm | t 9.53mm)', kg: 284.24, m2: 3.830 },
    { nps: '54" Std', nama: 'Pipa 54" Std (OD 1372.0mm | t 9.53mm)', kg: 320.20, m2: 4.310 },
    { nps: '56" Std', nama: 'Pipa 56" Std (OD 1422.4mm | t 9.53mm)', kg: 332.06, m2: 4.469 },
    { nps: '56" XS', nama: 'Pipa 56" XS (OD 1422.4mm | t 12.70mm)', kg: 441.52, m2: 4.469 },
    { nps: '60" Std', nama: 'Pipa 60" Std (OD 1524.0mm | t 9.53mm)', kg: 355.92, m2: 4.788 },
    { nps: '60" XS', nama: 'Pipa 60" XS (OD 1524.0mm | t 12.70mm)', kg: 473.31, m2: 4.788 },
    { nps: '64" Std', nama: 'Pipa 64" Std (OD 1626.0mm | t 9.53mm)', kg: 379.89, m2: 5.108 },
    { nps: '72" Std', nama: 'Pipa 72" Std (OD 1829.0mm | t 9.53mm)', kg: 427.60, m2: 5.746 },
    { nps: '72" XS', nama: 'Pipa 72" XS (OD 1829.0mm | t 12.70mm)', kg: 568.84, m2: 5.746 },
    { nps: '80" Std', nama: 'Pipa 80" Std (OD 2032.0mm | t 9.53mm)', kg: 475.31, m2: 6.384 },
    { nps: '80" XS', nama: 'Pipa 80" XS (OD 2032.0mm | t 12.70mm)', kg: 632.45, m2: 6.384 }
  ],
  elbow: [],
  tee_flange: [
    { nama: 'Flange WN/SO 2" #150', kg: 2.30, m2: 0.068 },
    { nama: 'Flange WN/SO 3" #150', kg: 4.10, m2: 0.095 },
    { nama: 'Flange WN/SO 4" #150', kg: 6.80, m2: 0.125 },
    { nama: 'Flange WN/SO 6" #150', kg: 11.50, m2: 0.185 },
    { nama: 'Flange WN/SO 8" #150', kg: 18.20, m2: 0.258 },
    { nama: 'Flange WN/SO 10" #150', kg: 25.40, m2: 0.340 },
    { nama: 'Flange WN/SO 12" #150', kg: 36.50, m2: 0.445 },
    { nama: 'Flange WN/SO 16" #150', kg: 61.00, m2: 0.652 },
    { nama: 'Flange WN/SO 20" #150', kg: 92.00, m2: 0.880 },
    { nama: 'Flange WN/SO 24" #150', kg: 132.00, m2: 1.150 }
  ],
  wf: [
    { nama: 'WF 150x75x5x7', kg: 14.00, m2: 0.580 },
    { nama: 'WF 200x100x5.5x8', kg: 21.30, m2: 0.778 },
    { nama: 'WF 250x125x6x9', kg: 29.60, m2: 0.976 },
    { nama: 'WF 300x150x6.5x9', kg: 36.70, m2: 1.174 },
    { nama: 'WF 350x175x7x11', kg: 49.60, m2: 1.372 },
    { nama: 'WF 400x200x8x13', kg: 66.00, m2: 1.568 },
    { nama: 'WF 450x200x9x14', kg: 76.00, m2: 1.664 },
    { nama: 'WF 500x200x10x16', kg: 89.60, m2: 1.760 },
    { nama: 'H-Beam 150x150x7x10', kg: 31.50, m2: 0.872 },
    { nama: 'H-Beam 200x200x8x12', kg: 49.90, m2: 1.168 },
    { nama: 'H-Beam 250x250x9x14', kg: 72.40, m2: 1.464 },
    { nama: 'H-Beam 300x300x10x15', kg: 94.00, m2: 1.760 }
  ],
  sekunder: [
    { nama: 'UNP 80x45x6', kg: 8.64, m2: 0.328 },
    { nama: 'UNP 100x50x5', kg: 9.36, m2: 0.390 },
    { nama: 'UNP 120x55x7', kg: 13.40, m2: 0.446 },
    { nama: 'UNP 150x75x6.5', kg: 18.60, m2: 0.587 },
    { nama: 'UNP 200x80x7.5', kg: 24.60, m2: 0.705 },
    { nama: 'CNP 100x50x20x2.3', kg: 4.06, m2: 0.470 },
    { nama: 'CNP 125x50x20x2.3', kg: 4.51, m2: 0.520 },
    { nama: 'CNP 150x50x20x2.3', kg: 4.96, m2: 0.570 },
    { nama: 'CNP 150x65x20x3.2', kg: 7.51, m2: 0.628 },
    { nama: 'Siku L 50x50x5', kg: 3.77, m2: 0.200 },
    { nama: 'Siku L 60x60x6', kg: 5.42, m2: 0.240 },
    { nama: 'Siku L 70x70x7', kg: 7.38, m2: 0.280 },
    { nama: 'Siku L 75x75x7', kg: 7.96, m2: 0.300 },
    { nama: 'Siku L 100x100x10', kg: 15.10, m2: 0.400 }
  ]
};

DB.pipa.forEach(p => {
  const numMatch = p.nps.match(/^(\d+(?:\.\d+)?|\d+\/\d+)/);
  let inch = 1;
  if (numMatch) {
    if (numMatch[1].includes('/')) {
      const parts = numMatch[1].split('/');
      inch = parseFloat(parts[0]) / parseFloat(parts[1]);
    } else {
      inch = parseFloat(numMatch[1]);
    }
  }
  const panjangElbowM = (Math.PI / 2) * (1.5 * inch * 0.0254);
  const labelSch = p.nps.includes('Std') || p.nps.includes('XS') ? p.nps : `${p.nps} Sch 40`;

  DB.elbow.push({
    nama: `Elbow 90° LR ${labelSch}`,
    kg: Number((p.kg * panjangElbowM).toFixed(2)),
    m2: Number((p.m2 * panjangElbowM).toFixed(3))
  });

  DB.tee_flange.unshift({
    nama: `Equal Tee ${labelSch}`,
    kg: Number((p.kg * panjangElbowM * 1.45).toFixed(2)),
    m2: Number((p.m2 * panjangElbowM * 1.35).toFixed(3))
  });
});
