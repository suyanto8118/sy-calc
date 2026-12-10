document.addEventListener('DOMContentLoaded', () => {
  const htmlManpower = `
  <div class="card" id="card-manpower">
    <div class="card-title">4. Estimasi Personil & Kompensasi Cuaca</div>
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
        <option value="30">30% - Musim Hujan Tinggi (Sumatera/Outdoor)</option>
        <option value="40">40% - Cuaca Ekstrem / Curah Hujan Sangat Tinggi</option>
      </select>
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
        <span>Tim Blasting & Painting (3 Coat)</span>
        <span class="coat-res" id="res-org-cat">0 Orang (0 Regu)</span>
      </div>
      <div class="coat-sub">
        <span>Target Hari Cerah:</span>
        <strong id="res-target-m2">0.00 M²/hari</strong>
      </div>
    </div>
    <div class="preview-box" style="background:#fefce8; border-color:#fef08a;">
      <div class="preview-item">
        <span>Total Kebutuhan Personil</span>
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

function hitungManpower() {
  const elHari = document.getElementById('mp-hari');
  if (!elHari) return null;

  const hari = parseFloat(elHari.value) || 1;
  const jamEfektif = parseFloat(document.getElementById('mp-jam').value) || 7;
  const cuacaPct = parseFloat(document.getElementById('mp-cuaca').value) || 0;
  const faktorCuaca = Math.max(0.1, 1 - (cuacaPct / 100));

  const mhTon = parseFloat(document.getElementById('mp-mh-ton').value) || 30;
  const prodCat = parseFloat(document.getElementById('mp-prod-cat').value) || 35;

  const totalTon = (typeof totalBeratGlobal !== 'undefined' ? totalBeratGlobal : 0) / 1000;
  const luasTotal = (typeof totalLuasGlobal !== 'undefined' ? totalLuasGlobal : 0);
  const kapJamPerOrang = hari * jamEfektif;

  const totalMhBaja = totalTon * mhTon;
  const orgBajaNormal = kapJamPerOrang > 0 ? (totalMhBaja / kapJamPerOrang) : 0;
  const orgBajaCuaca = Math.ceil(orgBajaNormal / faktorCuaca);
  const hariCerahEfektif = Math.max(1, hari * faktorCuaca);
  const targetTonCerah = totalTon / hariCerahEfektif;

  const totalHariTimCat = prodCat > 0 ? (luasTotal / prodCat) : 0;
  const timCatNormal = hari > 0 ? (totalHariTimCat / hari) : 0;
  const timCatCuaca = Math.ceil(timCatNormal / faktorCuaca);
  const orgCatTotal = timCatCuaca * 2;
  const targetM2Cerah = luasTotal / hariCerahEfektif;

  const totalSemuaOrang = orgBajaCuaca + orgCatTotal;

  document.getElementById('res-org-baja').textContent = `${orgBajaCuaca} Orang (Normal: ${Math.ceil(orgBajaNormal)})`;
  document.getElementById('res-target-ton').textContent = `${targetTonCerah.toFixed(3)} Ton/hari`;
  document.getElementById('res-org-cat').textContent = `${orgCatTotal} Orang (${timCatCuaca} Regu)`;
  document.getElementById('res-target-m2').textContent = `${targetM2Cerah.toFixed(2)} M²/hari`;
  document.getElementById('res-total-mp').textContent = `${totalSemuaOrang} Personil`;
  document.getElementById('res-hari-cerah').textContent = `${hariCerahEfektif.toFixed(1)} Hari`;

  return {
    hari, jamEfektif, cuacaPct, mhTon, prodCat,
    totalTon, orgBajaNormal, orgBajaCuaca, targetTonCerah,
    timCatCuaca, orgCatTotal, targetM2Cerah, totalSemuaOrang, hariCerahEfektif
  };
}
