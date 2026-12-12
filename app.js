let daftarRekap = JSON.parse(localStorage.getItem('rekap_fab_v1')) || [];
let totalLuasGlobal = 0;

function muatInfoProyek() {
  const info = JSON.parse(localStorage.getItem('info_proyek_v1')) || {};
  document.getElementById('info-proyek').value = info.proyek || '';
  document.getElementById('info-dwg').value = info.dwg || '';
  document.getElementById('info-pic').value = info.pic || '';
}

function simpanInfoProyek() {
  const info = {
    proyek: document.getElementById('info-proyek').value,
    dwg: document.getElementById('info-dwg').value,
    pic: document.getElementById('info-pic').value
  };
  localStorage.setItem('info_proyek_v1', JSON.stringify(info));
}

function ubahTipeRadiusElbow() {
  const tipeR = document.getElementById('ce-tipe-r').value;
  const grupRManual = document.getElementById('grup-ce-r-manual');
  grupRManual.style.display = tipeR === 'manual' ? 'block' : 'none';
  hitungPreview();
}

function ubahKategori() {
  const kat = document.getElementById('kategori').value;
  const selUkuran = document.getElementById('ukuran');
  const grupUkuran = document.getElementById('grup-ukuran');
  const grupStd = document.getElementById('grup-dimensi-standar');
  const grupCustomPipe = document.getElementById('grup-pipa-custom');
  const grupCustomElbow = document.getElementById('grup-elbow-custom');
  const grupPlat = document.getElementById('grup-plat');
  const labelNilai = document.getElementById('label-nilai');
  const inputNilai = document.getElementById('nilai');

  grupUkuran.style.display = 'none';
  grupStd.style.display = 'none';
  grupCustomPipe.style.display = 'none';
  if (grupCustomElbow) grupCustomElbow.style.display = 'none';
  grupPlat.style.display = 'none';

  if (kat === 'plat') {
    grupPlat.style.display = 'block';
  } else if (kat === 'pipa_custom') {
    grupCustomPipe.style.display = 'block';
  } else if (kat === 'elbow_custom') {
    if (grupCustomElbow) grupCustomElbow.style.display = 'block';
  } else {
    grupUkuran.style.display = 'block';
    grupStd.style.display = 'grid';

    selUkuran.innerHTML = '';
    DB[kat].forEach((item, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = item.nama;
      selUkuran.appendChild(opt);
    });

    if (kat === 'elbow' || kat === 'tee_flange') {
      labelNilai.textContent = 'Satuan';
      inputNilai.value = 1;
      inputNilai.disabled = true;
    } else {
      labelNilai.textContent = 'Panjang (Meter)';
      inputNilai.value = 6;
      inputNilai.disabled = false;
    }
  }
  hitungPreview();
}

function kalkulasiSaatIni() {
  const kat = document.getElementById('kategori').value;
  let deskripsi = '', volTeks = '', beratKg = 0, luasM2 = 0;

  if (kat === 'plat') {
    const p = parseFloat(document.getElementById('plat-p').value) || 0;
    const l = parseFloat(document.getElementById('plat-l').value) || 0;
    const t = parseFloat(document.getElementById('plat-t').value) || 0;
    const sisi = parseInt(document.getElementById('plat-sisi').value) || 2;
    const qty = parseInt(document.getElementById('plat-qty').value) || 0;

    const luas1Sisi = (p / 1000) * (l / 1000);
    beratKg = luas1Sisi * (t / 1000) * 7850 * qty;
    luasM2 = luas1Sisi * sisi * qty;
    deskripsi = `Pelat ${p}x${l}x${t}mm (${sisi} sisi)`;
    volTeks = `${qty} pcs`;
  } else if (kat === 'pipa_custom') {
    const labelKustom = document.getElementById('cp-nama').value.trim();
    const od = parseFloat(document.getElementById('cp-od').value) || 0;
    const wt = parseFloat(document.getElementById('cp-wt').value) || 0;
    const panjang = parseFloat(document.getElementById('cp-panjang').value) || 0;
    const qty = parseInt(document.getElementById('cp-qty').value) || 0;
    const sisi = parseInt(document.getElementById('cp-sisi').value) || 1;

    const kgPerM = od > wt ? (od - wt) * wt * 0.0246615 : 0;
    const kelilingLuarM = Math.PI * (od / 1000);
    const idMm = Math.max(0, od - (2 * wt));
    const kelilingDalamM = Math.PI * (idMm / 1000);
    const m2PerM = sisi === 2 ? (kelilingLuarM + kelilingDalamM) : kelilingLuarM;

    beratKg = kgPerM * panjang * qty;
    luasM2 = m2PerM * panjang * qty;
    const namaDasar = labelKustom || `Pipa Custom OD ${od}mm x t ${wt}mm`;
    deskripsi = sisi === 2 ? `${namaDasar} (Ext+Int)` : namaDasar;
    volTeks = `${(panjang * qty).toFixed(2)} m (${qty} btg)`;
  } else if (kat === 'elbow_custom') {
    const labelKustom = document.getElementById('ce-nama').value.trim();
    const od = parseFloat(document.getElementById('ce-od').value) || 0;
    const wt = parseFloat(document.getElementById('ce-wt').value) || 0;
    const tipeR = document.getElementById('ce-tipe-r').value;
    const qty = parseInt(document.getElementById('ce-qty').value) || 0;
    const sisi = parseInt(document.getElementById('ce-sisi').value) || 1;

    let radiusMm = 0;
    let labelR = '';
    if (tipeR === 'manual') {
      radiusMm = parseFloat(document.getElementById('ce-r-manual').value) || 0;
      labelR = `R=${radiusMm}mm`;
    } else {
      const mult = parseFloat(tipeR) || 1.5;
      radiusMm = od * mult;
      labelR = mult === 1.5 ? 'LR' : 'SR';
    }

    const panjangBusurM = (Math.PI / 2) * (radiusMm / 1000);
    const kgPerM = od > wt ? (od - wt) * wt * 0.0246615 : 0;
    const kelilingLuarM = Math.PI * (od / 1000);
    const idMm = Math.max(0, od - (2 * wt));
    const kelilingDalamM = Math.PI * (idMm / 1000);
    const m2PerM = sisi === 2 ? (kelilingLuarM + kelilingDalamM) : kelilingLuarM;

    beratKg = kgPerM * panjangBusurM * qty;
    luasM2 = m2PerM * panjangBusurM * qty;

    const namaDasar = labelKustom || `Elbow 90° ${labelR} Custom OD ${od}mm x t ${wt}mm`;
    deskripsi = sisi === 2 ? `${namaDasar} (Ext+Int)` : namaDasar;
    volTeks = `${qty} pcs`;
  } else {
    const idx = document.getElementById('ukuran').value;
    const item = DB[kat][idx];
    const qty = parseInt(document.getElementById('qty').value) || 0;

    if (kat === 'elbow' || kat === 'tee_flange') {
      beratKg = item.kg * qty;
      luasM2 = item.m2 * qty;
      deskripsi = item.nama;
      volTeks = `${qty} pcs`;
    } else {
      const panjang = parseFloat(document.getElementById('nilai').value) || 0;
      beratKg = item.kg * panjang * qty;
      luasM2 = item.m2 * panjang * qty;
      deskripsi = item.nama;
      volTeks = `${(panjang * qty).toFixed(2)} m (${qty} btg)`;
    }
  }
  return { deskripsi, volTeks, beratKg, luasM2 };
}

function hitungPreview() {
  const res = kalkulasiSaatIni();
  document.getElementById('prev-kg').textContent = res.beratKg.toFixed(2) + ' KG';
  document.getElementById('prev-m2').textContent = res.luasM2.toFixed(3) + ' M²';
}

function tambahItem() {
  const res = kalkulasiSaatIni();
  if (res.beratKg <= 0 && res.luasM2 <= 0) {
    alert('Masukkan ukuran/jumlah yang valid.');
    return;
  }
  daftarRekap.push(res);
  simpanDanRender();
}

function hapusItem(index) {
  daftarRekap.splice(index, 1);
  simpanDanRender();
}

function hapusSemua() {
  if (daftarRekap.length === 0) return;
  if (confirm('Hapus seluruh daftar rekap proyek ini?')) {
    daftarRekap = [];
    simpanDanRender();
  }
}
