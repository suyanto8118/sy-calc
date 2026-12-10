document.addEventListener('DOMContentLoaded', () => {
  const htmlManpower = `
  <div class="card" id="card-manpower">
    <div class="card-title">4. Pra-Painting, Personil & Kompensasi Cuaca</div>
    <div class="row-2">
      <div class="form-group">
        <label for="mp-hari">Target Durasi (Hari Kerja)</label>
        <input type="number" id="mp-hari" value="14" min="1" oninput="hitungManpower()">
      </div>
      <div class="form-group">
        <label for="mp-jam">Jam Kerja Efektif / Hari</label>
        <input type="number" id="mp-jam" value="7" min="1" max="24" oninput="hitungManpower()">
      </div>
    </div>
    <div class="form-group">
      <label for="mp-cuaca">Faktor Risiko Hujan / Cuaca Buruk (%)</label>
      <select id="mp-cuaca" onchange="hitungManpower()">
        <option value="0">0% - Indoor / Workshop Tertutup (Tanpa Hujan)</option>
        <option value="10">10% - Musim Kemarau / Cerah</option>
        <option value="20" selected>20% - Pancaroba / Hujan Sedang</option>
        <option value="30">30% - Musim Hujan Tinggi (Jambi/Sumatera Outdoor)</option>
        <option value="40">40% - Cuaca Ekstrem / Curah Hujan Sangat Tinggi</option>
      </select>
    </div>

    <div class="coat-box" style="background:#fff7ed; border-color:#fed7aa;">
      <div class="coat-header">
        <span style="color:#9a3412;">Pra-Painting (Surface Prep)</span>
        <span class="coat-res" id="res-prep-cons" style="color:#9a3412;">0 Kg Pasir</span>
      </div>
      <div class="row-2">
        <div class="form-group" style="margin-bottom:4px;">
          <label for="mp-prep-jenis">Metode Pembersihan</label>
          <select id="mp-prep-jenis" onchange="ubahMetodePrep()">
            <option value="blast">Sandblasting (Sa 2.5)</option>
            <option value="power">Power Tool (St 2 / St 3)</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom:4px;">
          <label id="lbl-prep-rate" for="mp-prep-rate">Pasir Abrasive (Kg/M²)</label>
          <input type="number" id="mp-prep-rate" value="30" step="any" min="1" oninput="hitungManpower()">
        </div>
      </div>
      <div class="row-2" style="margin-top:4px;">
        <div class="form-group" style="margin-bottom:4px;">
          <label for="mp-prep-prod">Kapasitas Regu Prep (M²/Hari)</label>
          <input type="number" id="mp-prep-prod" value="50" min="1" oninput="hitungManpower()">
        </div>
        <div class="form-group" style="margin-bottom:4px;">
          <label for="mp-prep-flash">Cadangan Flash Rust Hujan (%)</label>
          <input type="number" id="mp-prep-flash" value="15" min="0" oninput="hitungManpower()">
        </div>
      </div>
      <div class="coat-sub">
        <span>Personil Prep (Blaster/Grinder):</span>
        <strong id="res-org-prep">0 Orang (0 Regu)</strong>
      </div>
    </div>

    <div class="row-2">
      <div class="form-group">
        <label for="mp-mh-ton">Indeks Baja/Pipa (MH/Ton)</label>
        <input type="number" id="mp-mh-ton" value="30" min="1" oninput="hitungManpower()">
      </div>
      <div class="form-group">
        <label for="mp-prod-cat">Kapasitas Regu Cat (M²/Hari)</label>
        <input type="number" id="mp-prod-cat" value="35" min="1" oninput="hitungManpower()">
      </div>
    </div>
    <div class="coat-box">
      <div class="coat-header">
        <span>Tim Fabrikasi / Erection</span>
        <span class="coat-res" id="res-org-baja">0 Orang</span>
      </div>
      <div class="coat-sub">
        <span>Target Hari Cerah:</span>
        <strong id="res-target-ton">0.000 Ton/hari</strong>
      </div>
    </div>
    <div class="coat-box">
      <div class="coat-header">
        <span>Tim Painting (3 Coat)</span>
        <span class="coat-res" id="res-org-cat">0 Orang (0 Regu)</span>
      </div>
      <div class="coat-sub">
        <span>Target Hari Cerah:</span>
        <strong id="res-target-m2">0.00 M²/hari</strong>
      </div>
    </div>
    <div class="preview-box" style="background:#fefce8; border-color:#fef08a;">
      <div class="preview-item">
        <span>Total Semua Personil</span>
        <strong id="res-total-mp" style="color:#854d0e;">0 Personil</strong>
      </div>
      <div class="preview-item">
        <span>Estimasi Hari Cerah</span>
        <strong id="res-hari-cerah" style="color:#854d0e;">0.0 Hari</strong>
      </div>
    </div>
  </div>`;

  const cardCat = document.querySelectorAll('.card')[3];
  if (cardCat) {
    cardCat.insertAdjacentHTML('afterend', htmlManpower);
    hitungManpower();
  }
});

function ubahMetodePrep() {
  const jenis = document.getElementById('mp-prep-jenis').value;
  const lblRate = document.getElementById('lbl-prep-rate');
  const inpRate = document.getElementById('mp-prep-rate');
  const inpProd = document.getElementById('mp-prep-prod');

  if (jenis === 'blast') {
    lblRate.textContent = 'Pasir Abrasive (Kg/M²)';
    inpRate.value = 30;
    inpProd.value = 50;
  } else {
    lblRate.textContent = 'Daya Tahan Mata Gerinda (M²/Pcs)';
    inpRate.value = 10;
    inpProd.value = 20;
  }
  hitungManpower();
}

function hitungManpower() {
  const elHari = document.getElementById('mp-hari');
  if (!elHari) return null;

  const hari = parseFloat(elHari.value) || 1;
  const jamEfektif = parseFloat(document.getElementById('mp-jam').value) || 7;
  const cuacaPct = parseFloat(document.getElementById('mp-cuaca').value) || 0;
  const faktorCuaca = Math.max(0.1, 1 - (cuacaPct / 100));
  const hariCerahEfektif = Math.max(1, hari * faktorCuaca);

  const totalTon = (typeof totalBeratGlobal !== 'undefined' ? totalBeratGlobal : 0) / 1000;
  const luasTotal = (typeof totalLuasGlobal !== 'undefined' ? totalLuasGlobal : 0);

  // 1. Pra-Painting (Sandblasting / Power Tool)
  const prepJenis = document.getElementById('mp-prep-jenis').value;
  const prepRate = parseFloat(document.getElementById('mp-prep-rate').value) || 1;
  const prepProd = parseFloat(document.getElementById('mp-prep-prod').value) || 50;
  const flashPct = cuacaPct > 0 ? (parseFloat(document.getElementById('mp-prep-flash').value) || 0) : 0;
  const luasPrepEfektif = luasTotal * (1 + (flashPct / 100));

  let prepMaterialTeks = '';
  let prepQtyAngka = 0;
  let prepSatuan = '';

  if (prepJenis === 'blast') {
    prepQtyAngka = luasPrepEfektif * prepRate;
    const karung50 = Math.ceil(prepQtyAngka / 50);
    prepSatuan = 'Kg Pasir';
    prepMaterialTeks = `${prepQtyAngka.toFixed(0)} Kg (${karung50} Sak @50kg)`;
  } else {
    prepQtyAngka = Math.ceil(luasPrepEfektif / prepRate);
    prepSatuan = 'Pcs Mata Gerinda';
    prepMaterialTeks = `${prepQtyAngka} Pcs Wire Brush/Disc`;
  }

  const hariReguPrep = prepProd > 0 ? (luasPrepEfektif / prepProd) : 0;
  const reguPrep = Math.ceil((hariReguPrep / hari) / faktorCuaca);
  const orgPrep = reguPrep * 2;

  // 2. Baja / Pipa
  const mhTon = parseFloat(document.getElementById('mp-mh-ton').value) || 30;
  const kapJamPerOrang = hari * jamEfektif;
  const orgBajaNormal = kapJamPerOrang > 0 ? ((totalTon * mhTon) / kapJamPerOrang) : 0;
  const orgBajaCuaca = Math.ceil(orgBajaNormal / faktorCuaca);
  const targetTonCerah = totalTon / hariCerahEfektif;

  // 3. Painting 3 Coat
  const prodCat = parseFloat(document.getElementById('mp-prod-cat').value) || 35;
  const timCatNormal = hari > 0 ? ((luasTotal / prodCat) / hari) : 0;
  const timCatCuaca = Math.ceil(timCatNormal / faktorCuaca);
  const orgCatTotal = timCatCuaca * 2;
  const targetM2Cerah = luasTotal / hariCerahEfektif;

  const totalSemuaOrang = prepJenis ? (orgPrep + orgBajaCuaca + orgCatTotal) : (orgBajaCuaca + orgCatTotal);

  document.getElementById('res-prep-cons').textContent = prepMaterialTeks;
  document.getElementById('res-org-prep').textContent = `${orgPrep} Orang (${reguPrep} Regu)`;
  document.getElementById('res-org-baja').textContent = `${orgBajaCuaca} Orang (Normal: ${Math.ceil(orgBajaNormal)})`;
  document.getElementById('res-target-ton').textContent = `${targetTonCerah.toFixed(3)} Ton/hari`;
  document.getElementById('res-org-cat').textContent = `${orgCatTotal} Orang (${timCatCuaca} Regu)`;
  document.getElementById('res-target-m2').textContent = `${targetM2Cerah.toFixed(2)} M²/hari`;
  document.getElementById('res-total-mp').textContent = `${totalSemuaOrang} Personil`;
  document.getElementById('res-hari-cerah').textContent = `${hariCerahEfektif.toFixed(1)} Hari`;

  return {
    hari, jamEfektif, cuacaPct, mhTon, prodCat,
    prepJenis, prepMaterialTeks, prepQtyAngka, prepSatuan, flashPct, reguPrep, orgPrep,
    totalTon, orgBajaNormal, orgBajaCuaca, targetTonCerah,
    timCatCuaca, orgCatTotal, targetM2Cerah, totalSemuaOrang, hariCerahEfektif
  };
}
