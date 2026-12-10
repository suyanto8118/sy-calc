function exportExcelCakep() {
  if (daftarRekap.length === 0) {
    alert('Daftar rekap masih kosong.');
    return;
  }

  const proyek = document.getElementById('info-proyek').value.trim() || 'Tanpa Nama Proyek';
  const dwg = document.getElementById('info-dwg').value.trim() || '-';
  const pic = document.getElementById('info-pic').value.trim() || '-';
  const tgl = new Date().toLocaleDateString('id-ID');

  const hBlue = 'background:#1e40af;color:#ffffff;font-weight:bold;padding:6px;border:1px solid #1e40af;';
  const subBlue = 'background:#dbeafe;font-weight:bold;text-align:center;border:1px solid #94a3b8;';
  const tdC = 'text-align:center;border:1px solid #cbd5e1;padding:4px;';
  const tdL = 'text-align:left;border:1px solid #cbd5e1;padding:4px;';
  const tdR = 'text-align:right;border:1px solid #cbd5e1;padding:4px;';
  const lbl = 'font-weight:bold;background:#f1f5f9;border:1px solid #cbd5e1;padding:4px;';

  let out = [];
  out.push('<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">');
  out.push('<head><meta charset="UTF-8"></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt;">');
  out.push('<table style="border-collapse:collapse;width:100%;">');

  out.push('<tr><td colspan="6" style="font-size:14pt;font-weight:bold;background:#1e3a8a;color:#ffffff;padding:8px;text-align:center;">REKAPITULASI TONASE, PAINTING &amp; MANPOWER (BOQ)</td></tr>');
  out.push(`<tr><td colspan="2" style="${lbl}">NAMA PROYEK</td><td colspan="4" style="${tdL}">${proyek}</td></tr>`);
  out.push(`<tr><td colspan="2" style="${lbl}">NO. DRAWING / SPOOL</td><td colspan="2" style="${tdL}">${dwg}</td><td style="${lbl}">TANGGAL</td><td style="${tdC}">${tgl}</td></tr>`);
  out.push(`<tr><td colspan="2" style="${lbl}">ESTIMATOR / PIC</td><td colspan="4" style="${tdL}">${pic}</td></tr>`);
  out.push('<tr><td colspan="6" style="height:12px;"></td></tr>');

  // I. MATERIAL
  out.push(`<tr><td colspan="6" style="${hBlue}">I. DAFTAR MATERIAL &amp; LUASAN PAINTING</td></tr>`);
  out.push(`<tr><td style="${subBlue}">No</td><td colspan="2" style="${subBlue}">Deskripsi Material / Profil</td><td style="${subBlue}">Volume / Qty</td><td style="${subBlue}">Berat (KG)</td><td style="${subBlue}">Luas Cat (M²)</td></tr>`);

  let sumKg = 0, sumM2 = 0;
  daftarRekap.forEach((item, i) => {
    sumKg += item.beratKg;
    sumM2 += item.luasM2;
    const bg = i % 2 === 1 ? 'background:#f8fafc;' : '';
    out.push(`<tr style="${bg}"><td style="${tdC}">${i + 1}</td><td colspan="2" style="${tdL}">${item.deskripsi}</td><td style="${tdC}">${item.volTeks}</td><td style="${tdR}">${item.beratKg.toFixed(2)}</td><td style="${tdR}">${item.luasM2.toFixed(3)}</td></tr>`);
  });
  out.push(`<tr style="background:#eff6ff;font-weight:bold;"><td colspan="4" style="${tdR}">TOTAL MATERIAL (TONASE: ${(sumKg / 1000).toFixed(3)} TON)</td><td style="${tdR}">${sumKg.toFixed(2)}</td><td style="${tdR}">${sumM2.toFixed(3)}</td></tr>`);
  out.push('<tr><td colspan="6" style="height:12px;"></td></tr>');

  // II. PAINTING
  const cat = hitungCat();
  const d1 = document.getElementById('dft-1').value, vs1 = document.getElementById('vs-1').value, l1 = document.getElementById('loss-1').value, t1 = document.getElementById('thin-1').value;
  const d2 = document.getElementById('dft-2').value, vs2 = document.getElementById('vs-2').value, l2 = document.getElementById('loss-2').value, t2 = document.getElementById('thin-2').value;
  const d3 = document.getElementById('dft-3').value, vs3 = document.getElementById('vs-3').value, l3 = document.getElementById('loss-3').value, t3 = document.getElementById('thin-3').value;

  out.push('<tr><td colspan="6" style="background:#15803d;color:#ffffff;font-weight:bold;padding:6px;border:1px solid #15803d;">II. KEBUTUHAN CAT 3 LAPIS, KEMASAN &amp; THINNER</td></tr>');
  out.push('<tr style="background:#dcfce7;font-weight:bold;text-align:center;"><td colspan="2" style="border:1px solid #94a3b8;">Lapisan Cat</td><td style="border:1px solid #94a3b8;">Spesifikasi Teknis</td><td style="border:1px solid #94a3b8;">Cat (Liter)</td><td style="border:1px solid #94a3b8;">Order Kemasan</td><td style="border:1px solid #94a3b8;">Thinner (Liter)</td></tr>');
  out.push(`<tr><td colspan="2" style="${tdL}">1st Coat - Primer</td><td style="${tdC}">DFT ${d1}µm | VS ${vs1}% | Loss ${l1}% | Thin ${t1}%</td><td style="${tdR}">${cat.c1.liter.toFixed(2)}</td><td style="${tdC}">${cat.c1.kemasan} ${cat.satuanKemasan}</td><td style="${tdR}">${cat.c1.thinner.toFixed(2)}</td></tr>`);
  out.push(`<tr style="background:#f8fafc;"><td colspan="2" style="${tdL}">2nd Coat - Intermediate</td><td style="${tdC}">DFT ${d2}µm | VS ${vs2}% | Loss ${l2}% | Thin ${t2}%</td><td style="${tdR}">${cat.c2.liter.toFixed(2)}</td><td style="${tdC}">${cat.c2.kemasan} ${cat.satuanKemasan}</td><td style="${tdR}">${cat.c2.thinner.toFixed(2)}</td></tr>`);
  out.push(`<tr><td colspan="2" style="${tdL}">3rd Coat - Topcoat</td><td style="${tdC}">DFT ${d3}µm | VS ${vs3}% | Loss ${l3}% | Thin ${t3}%</td><td style="${tdR}">${cat.c3.liter.toFixed(2)}</td><td style="${tdC}">${cat.c3.kemasan} ${cat.satuanKemasan}</td><td style="${tdR}">${cat.c3.thinner.toFixed(2)}</td></tr>`);
  out.push(`<tr style="background:#f0fdf4;font-weight:bold;"><td colspan="3" style="${tdR}">TOTAL KEBUTUHAN CAT &amp; THINNER</td><td style="${tdR}">${cat.totLit.toFixed(2)}</td><td style="${tdC}">${cat.c1.kemasan + cat.c2.kemasan + cat.c3.kemasan} ${cat.satuanKemasan}</td><td style="${tdR}">${cat.totThin.toFixed(2)}</td></tr>`);

  // III. MANPOWER & CUACA
  if (typeof hitungManpower === 'function') {
    const mp = hitungManpower();
    const labelPrep = mp.prepJenis === 'blast' ? 'Sandblasting Sa 2.5' : 'Power Tool St 2/St 3';
    out.push('<tr><td colspan="6" style="height:12px;"></td></tr>');
    out.push(`<tr><td colspan="6" style="background:#9a3412;color:#ffffff;font-weight:bold;padding:6px;border:1px solid #9a3412;">III. PRA-PAINTING, PERSONIL &amp; KOMPENSASI CUACA (RISIKO HUJAN ${mp.cuacaPct}%)</td></tr>`);
    out.push(`<tr style="background:#ffedd5;font-weight:bold;text-align:center;"><td colspan="2" style="border:1px solid #94a3b8;">Divisi / Pekerjaan</td><td style="border:1px solid #94a3b8;">Parameter Kerja</td><td style="border:1px solid #94a3b8;">Consumable / Normal</td><td style="border:1px solid #94a3b8;">Personil + Cuaca</td><td style="border:1px solid #94a3b8;">Target Hari Cerah (${mp.hariCerahEfektif.toFixed(1)} Hr)</td></tr>`);
    out.push(`<tr><td colspan="2" style="${tdL}">Pra-Painting (${labelPrep})</td><td style="${tdC}">Cadangan Flash Rust ${mp.flashPct}%</td><td style="${tdC}">${mp.prepMaterialTeks}</td><td style="${tdC}"><b>${mp.orgPrep} Orang (${mp.reguPrep} Regu)</b></td><td style="${tdR}">${mp.targetM2Cerah.toFixed(2)} M²/hari</td></tr>`);
    out.push(`<tr style="background:#f8fafc;"><td colspan="2" style="${tdL}">Tim Fabrikasi / Erection</td><td style="${tdC}">${mp.hari} Hr | ${mp.jamEfektif} Jam/Hr | ${mp.mhTon} MH/Ton</td><td style="${tdC}">${Math.ceil(mp.orgBajaNormal)} Orang</td><td style="${tdC}"><b>${mp.orgBajaCuaca} Orang</b></td><td style="${tdR}">${mp.targetTonCerah.toFixed(3)} Ton/hari</td></tr>`);
    out.push(`<tr><td colspan="2" style="${tdL}">Tim Painting (3 Coat)</td><td style="${tdC}">Kapasitas ${mp.prodCat} M²/hari/regu</td><td style="${tdC}">${mp.timCatCuaca * 2} Orang</td><td style="${tdC}"><b>${mp.orgCatTotal} Orang (${mp.timCatCuaca} Regu)</b></td><td style="${tdR}">${mp.targetM2Cerah.toFixed(2)} M²/hari</td></tr>`);
    out.push(`<tr style="background:#fef9c3;font-weight:bold;"><td colspan="4" style="${tdR}">TOTAL KEBUTUHAN PERSONIL PROYEK</td><td style="${tdC}">${mp.totalSemuaOrang} Personil</td><td style="${tdC}"></td></tr>`);
  }

  out.push('</table></body></html>');

  const namaFileAman = dwg !== '-' ? dwg.replace(/[^a-zA-Z0-9-_]/g, '_') : proyek.replace(/[^a-zA-Z0-9-_]/g, '_');
  const blob = new Blob([out.join('')], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BOQ_${namaFileAman}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}
