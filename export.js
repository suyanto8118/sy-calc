let totalBeratGlobal = 0;

function hitungDetailLapisan(luas, dftId, vsId, lossId, thinId, ukuranKemasan) {
  const dft = parseFloat(document.getElementById(dftId).value) || 0;
  const vs = parseFloat(document.getElementById(vsId).value) || 0;
  const loss = parseFloat(document.getElementById(lossId).value) || 0;
  const thinPct = parseFloat(document.getElementById(thinId).value) || 0;

  if (luas <= 0 || dft <= 0 || vs <= 0) {
    return { liter: 0, kemasan: 0, thinner: 0 };
  }
  const tsr = (vs * 10) / dft;
  const liter = (luas / tsr) * (1 + (loss / 100));
  const kemasan = Math.ceil(liter / ukuranKemasan);
  const thinner = liter * (thinPct / 100);

  return { liter, kemasan, thinner };
}

function hitungCat() {
  const ukKemasan = parseInt(document.getElementById('kemasan-cat').value) || 20;
  const satuanKemasan = ukKemasan === 20 ? 'Pail' : 'Kaleng';

  const c1 = hitungDetailLapisan(totalLuasGlobal, 'dft-1', 'vs-1', 'loss-1', 'thin-1', ukKemasan);
  const c2 = hitungDetailLapisan(totalLuasGlobal, 'dft-2', 'vs-2', 'loss-2', 'thin-2', ukKemasan);
  const c3 = hitungDetailLapisan(totalLuasGlobal, 'dft-3', 'vs-3', 'loss-3', 'thin-3', ukKemasan);

  const totLit = c1.liter + c2.liter + c3.liter;
  const totThin = c1.thinner + c2.thinner + c3.thinner;

  document.getElementById('lit-primer').textContent = `${c1.liter.toFixed(2)} L (${c1.kemasan} ${satuanKemasan})`;
  document.getElementById('res-thin-1').textContent = `${c1.thinner.toFixed(2)} Liter`;

  document.getElementById('lit-inter').textContent = `${c2.liter.toFixed(2)} L (${c2.kemasan} ${satuanKemasan})`;
  document.getElementById('res-thin-2').textContent = `${c2.thinner.toFixed(2)} Liter`;

  document.getElementById('lit-top').textContent = `${c3.liter.toFixed(2)} L (${c3.kemasan} ${satuanKemasan})`;
  document.getElementById('res-thin-3').textContent = `${c3.thinner.toFixed(2)} Liter`;

  document.getElementById('lit-total').textContent = `${totLit.toFixed(2)} Liter`;
  document.getElementById('thin-total').textContent = `${totThin.toFixed(2)} Liter`;

  return { c1, c2, c3, totLit, totThin, ukKemasan, satuanKemasan };
}

function simpanDanRender() {
  localStorage.setItem('rekap_fab_v1', JSON.stringify(daftarRekap));
  const tbody = document.getElementById('tbody-rekap');
  tbody.innerHTML = '';

  let totalKg = 0;
  let totalM2 = 0;

  if (daftarRekap.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#64748b;">Belum ada item ditambahkan</td></tr>';
  } else {
    daftarRekap.forEach((item, i) => {
      totalKg += item.beratKg;
      totalM2 += item.luasM2;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.deskripsi}</td>
        <td class="num">${item.volTeks}</td>
        <td class="num">${item.beratKg.toFixed(2)}</td>
        <td class="num">${item.luasM2.toFixed(3)}</td>
        <td><button class="del-btn" onclick="hapusItem(${i})">&times;</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  totalBeratGlobal = totalKg;
  totalLuasGlobal = totalM2;
  document.getElementById('tot-kg').textContent = totalKg.toFixed(2);
  document.getElementById('tot-ton').textContent = (totalKg / 1000).toFixed(3) + ' T';
  document.getElementById('tot-m2').textContent = totalM2.toFixed(3) + ' M²';

  hitungCat();
  if (typeof hitungManpower === 'function') {
    hitungManpower();
  }
}

function exportCSV() {
  if (daftarRekap.length === 0) {
    alert('Daftar rekap masih kosong.');
    return;
  }

  const proyek = document.getElementById('info-proyek').value.trim() || 'Tanpa Nama Proyek';
  const dwg = document.getElementById('info-dwg').value.trim() || '-';
  const pic = document.getElementById('info-pic').value.trim() || '-';
  const tgl = new Date().toLocaleDateString('id-ID');

  let csv = `NAMA PROYEK,"${proyek}"\n`;
  csv += `NO. DRAWING / SPOOL,"${dwg}"\n`;
  csv += `ESTIMATOR / PIC,"${pic}",TANGGAL,"${tgl}"\n\n`;

  csv += 'No,Deskripsi Material,Volume / Qty,Berat (KG),Luas Painting (M2)\n';
  let sumKg = 0, sumM2 = 0;

  daftarRekap.forEach((item, i) => {
    sumKg += item.beratKg;
    sumM2 += item.luasM2;
    csv += `${i + 1},"${item.deskripsi}","${item.volTeks}",${item.beratKg.toFixed(2)},${item.luasM2.toFixed(3)}\n`;
  });
  csv += `,,TOTAL MATERIAL,${sumKg.toFixed(2)},${sumM2.toFixed(3)}\n\n`;

  const cat = hitungCat();
  const d1 = document.getElementById('dft-1').value, vs1 = document.getElementById('vs-1').value, l1 = document.getElementById('loss-1').value, t1 = document.getElementById('thin-1').value;
  const d2 = document.getElementById('dft-2').value, vs2 = document.getElementById('vs-2').value, l2 = document.getElementById('loss-2').value, t2 = document.getElementById('thin-2').value;
  const d3 = document.getElementById('dft-3').value, vs3 = document.getElementById('vs-3').value, l3 = document.getElementById('loss-3').value, t3 = document.getElementById('thin-3').value;

  csv += `KONSUMSI PAINTING & THINNER,Spesifikasi Teknis,Luas (M2),Cat (Liter),Order (${cat.satuanKemasan} ${cat.ukKemasan}L),Thinner (Liter)\n`;
  csv += `1st Coat - Primer,"DFT ${d1}um | VS ${vs1}% | Loss ${l1}% | Thin ${t1}%",${sumM2.toFixed(3)},${cat.c1.liter.toFixed(2)},${cat.c1.kemasan},${cat.c1.thinner.toFixed(2)}\n`;
  csv += `2nd Coat - Intermediate,"DFT ${d2}um | VS ${vs2}% | Loss ${l2}% | Thin ${t2}%",${sumM2.toFixed(3)},${cat.c2.liter.toFixed(2)},${cat.c2.kemasan},${cat.c2.thinner.toFixed(2)}\n`;
  csv += `3rd Coat - Topcoat,"DFT ${d3}um | VS ${vs3}% | Loss ${l3}% | Thin ${t3}%",${sumM2.toFixed(3)},${cat.c3.liter.toFixed(2)},${cat.c3.kemasan},${cat.c3.thinner.toFixed(2)}\n`;
  csv += `,,TOTAL KEBUTUHAN,${cat.totLit.toFixed(2)},,${cat.totThin.toFixed(2)}\n\n`;

  if (typeof hitungManpower === 'function') {
    const mp = hitungManpower();
    const labelPrep = mp.prepJenis === 'blast' ? 'Sandblasting Sa 2.5' : 'Power Tool St 2/St 3';
    csv += `PRA-PAINTING & PERSONIL,Parameter Kerja,Consumable / Normal,Personil + Cuaca (${mp.cuacaPct}%),Target Hari Cerah (${mp.hariCerahEfektif.toFixed(1)} Hari)\n`;
    csv += `Pra-Painting (${labelPrep}),"Flash Rust Cadangan ${mp.flashPct}%","${mp.prepMaterialTeks}",${mp.orgPrep} Orang (${mp.reguPrep} Regu),${mp.targetM2Cerah.toFixed(2)} M2/hari\n`;
    csv += `Tim Fabrikasi / Erection Baja,"Target ${mp.hari} Hari | ${mp.jamEfektif} Jam/Hari | ${mp.mhTon} MH/Ton",${Math.ceil(mp.orgBajaNormal)} Orang,${mp.orgBajaCuaca} Orang,${mp.targetTonCerah.toFixed(3)} Ton/hari\n`;
    csv += `Tim Painting (3 Coat),"Kapasitas ${mp.prodCat} M2/hari/regu",${mp.timCatCuaca * 2} Orang,${mp.orgCatTotal} Orang (${mp.timCatCuaca} Regu),${mp.targetM2Cerah.toFixed(2)} M2/hari\n`;
    csv += `,,TOTAL SEMUA PERSONIL,${mp.totalSemuaOrang} Orang,\n`;
  }

  const namaFileAman = dwg !== '-' ? dwg.replace(/[^a-zA-Z0-9-_]/g, '_') : proyek.replace(/[^a-zA-Z0-9-_]/g, '_');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BOQ_${namaFileAman}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

muatInfoProyek();
ubahKategori();
simpanDanRender();

document.body.insertAdjacentHTML('beforeend', '<div style="text-align:center; font-size:11px; color:#64748b; margin-top:16px;">Kalkulator Tonase &amp; Painting &bull; <b>Versi 1.2.0</b></div>');
