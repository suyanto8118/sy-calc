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
  if (typeof exportExcelCakep === 'function') {
    exportExcelCakep();
  }
}

muatInfoProyek();
ubahKategori();
simpanDanRender();

document.body.insertAdjacentHTML('beforeend', '<div style="text-align:center; font-size:11px; color:#64748b; margin-top:16px;">Kalkulator Tonase &amp; Painting &bull; <b>Versi 1.3.0</b></div>');
