(function() {
  const htmlScaffolding = `
  <div class="card" id="card-scaffolding">
    <div class="card-title">5. Kalkulator Scaffolding (Volume Area P × L × T)</div>
    <div class="row-3" style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px;">
      <div class="form-group">
        <label for="scaf-p">Panjang (m)</label>
        <input type="number" id="scaf-p" value="6" step="any" min="0.5" oninput="hitungScaffolding()">
      </div>
      <div class="form-group">
        <label for="scaf-l">Lebar (m)</label>
        <input type="number" id="scaf-l" value="4" step="any" min="0.5" oninput="hitungScaffolding()">
      </div>
      <div class="form-group">
        <label for="scaf-t">Tinggi (m)</label>
        <input type="number" id="scaf-t" value="6" step="any" min="1" oninput="hitungScaffolding()">
      </div>
    </div>

    <div class="row-2">
      <div class="form-group">
        <label for="scaf-bay">Jarak Tiang / Bay (m)</label>
        <select id="scaf-bay" onchange="hitungScaffolding()">
          <option value="1.5">1.5 Meter (Heavy Duty)</option>
          <option value="1.8" selected>1.8 Meter (Standar)</option>
          <option value="2.0">2.0 Meter (Light Duty)</option>
        </select>
      </div>
      <div class="form-group">
        <label for="scaf-lift">Tinggi Per Lift (m)</label>
        <select id="scaf-lift" onchange="hitungScaffolding()">
          <option value="1.8" selected>1.8 Meter (Standar)</option>
          <option value="2.0">2.0 Meter</option>
        </select>
      </div>
    </div>

    <div class="row-2">
      <div class="form-group">
        <label for="scaf-panjang-pipa">Panjang Pipa / Batang</label>
        <select id="scaf-panjang-pipa" onchange="hitungScaffolding()">
          <option value="6" selected>6 Meter / Batang</option>
          <option value="4">4 Meter / Batang</option>
        </select>
      </div>
      <div class="form-group">
        <label for="scaf-deck">Lantai Kerja (Catwalk)</label>
        <select id="scaf-deck" onchange="hitungScaffolding()">
          <option value="1" selected>1 Lantai Kerja (Top)</option>
          <option value="2">2 Lantai Kerja</option>
          <option value="0">Tanpa Catwalk</option>
        </select>
      </div>
    </div>

    <div class="row-2">
      <div class="form-group">
        <label for="scaf-norma">Norma (m³/Org/Hari)</label>
        <input type="number" id="scaf-norma" value="18" step="1" min="1" oninput="hitungScaffolding()">
      </div>
      <div class="form-group">
        <label for="scaf-hari">Target Pasang (Hari)</label>
        <input type="number" id="scaf-hari" value="2" step="1" min="1" oninput="hitungScaffolding()">
      </div>
    </div>

    <div class="preview-box" style="flex-direction:column; gap:6px; align-items:stretch; background:#f8fafc;">
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Volume Perancah:</span>
        <strong id="res-scaf-vol" style="color:#1e3a8a;">0.00 m³</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Pipa Tubular (Ø48.3mm):</span>
        <strong id="res-scaf-pipa">0 Btg (0.0 m)</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Clamp Mati (Fixed Clamp):</span>
        <strong id="res-scaf-mati">0 Pcs</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Clamp Hidup (Swivel Clamp):</span>
        <strong id="res-scaf-hidup">0 Pcs</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Base Plate / Jack Base:</span>
        <strong id="res-scaf-base">0 Pcs</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Catwalk / Steel Plank:</span>
        <strong id="res-scaf-plank">0 Pcs</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px; border-top:1px dashed #cbd5e1; padding-top:5px;">
        <span>Estimasi Berat Total:</span>
        <strong id="res-scaf-kg" style="color:#0f172a;">0.00 KG</strong>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12.5px;">
        <span>Kebutuhan Tim Scaffolder:</span>
        <strong id="res-scaf-mp" style="color:#16a34a;">0 Orang</strong>
      </div>
    </div>

    <button class="btn btn-primary" style="margin-top:8px;" onclick="tambahScaffoldingKeBOQ()">+ Masukkan Tonase Scaffolding ke BOQ</button>
  </div>
  `;

  const targetContainer = document.getElementById('card-manpower') || document.querySelectorAll('.card')[document.querySelectorAll('.card').length - 1];
  if (targetContainer) {
    targetContainer.insertAdjacentHTML('afterend', htmlScaffolding);
  }
})();

let hasilScafTerakhir = { vol: 0, kg: 0, deskripsi: '' };

function hitungScaffolding() {
  const P = parseFloat(document.getElementById('scaf-p').value) || 0;
  const L = parseFloat(document.getElementById('scaf-l').value) || 0;
  const T = parseFloat(document.getElementById('scaf-t').value) || 0;
  const bay = parseFloat(document.getElementById('scaf-bay').value) || 1.8;
  const liftH = parseFloat(document.getElementById('scaf-lift').value) || 1.8;
  const pBtg = parseFloat(document.getElementById('scaf-panjang-pipa').value) || 6;
  const jmlDeck = parseInt(document.getElementById('scaf-deck').value) || 0;
  const norma = parseFloat(document.getElementById('scaf-norma').value) || 18;
  const targetHari = parseFloat(document.getElementById('scaf-hari').value) || 1;

  const volM3 = P * L * T;
  const bayP = Math.max(1, Math.ceil(P / bay));
  const bayL = Math.max(1, Math.ceil(L / bay));
  const jmlTiang = (bayP + 1) * (bayL + 1);
  const jmlLift = Math.max(1, Math.ceil(T / liftH)) + 1;

  const mVertikal = jmlTiang * T;
  const mLedger = (bayL + 1) * P * jmlLift;
  const mTransom = (bayP + 1) * L * jmlLift;
  const mBracing = (mVertikal + mLedger + mTransom) * 0.22;
  const totalMeterPipa = mVertikal + mLedger + mTransom + mBracing;
  const totalBatangPipa = Math.ceil(totalMeterPipa / pBtg);

  const clampMati = jmlTiang * jmlLift * 2;
  const clampHidup = Math.ceil(clampMati * 0.35);
  const basePlate = jmlTiang;
  const lebarPlank = 0.25;
  const plankPerDeck = bayP * Math.ceil(L / lebarPlank);
  const totalPlank = plankPerDeck * jmlDeck;

  const beratPipaKg = totalMeterPipa * 4.37;
  const beratClampKg = (clampMati + clampHidup) * 1.1;
  const beratBaseKg = basePlate * 3.5;
  const beratPlankKg = totalPlank * (bay * 7.5);
  const totalBeratKg = beratPipaKg + beratClampKg + beratBaseKg + beratPlankKg;

  const manDays = volM3 / norma;
  const jmlOrang = volM3 > 0 ? Math.max(2, Math.ceil(manDays / targetHari)) : 0;

  document.getElementById('res-scaf-vol').textContent = volM3.toFixed(2) + ' m³';
  document.getElementById('res-scaf-pipa').textContent = `${totalBatangPipa} Btg (${totalMeterPipa.toFixed(1)} m)`;
  document.getElementById('res-scaf-mati').textContent = `${clampMati} Pcs`;
  document.getElementById('res-scaf-hidup').textContent = `${clampHidup} Pcs`;
  document.getElementById('res-scaf-base').textContent = `${basePlate} Pcs`;
  document.getElementById('res-scaf-plank').textContent = `${totalPlank} Pcs`;
  document.getElementById('res-scaf-kg').textContent = totalBeratKg.toFixed(2) + ' KG';
  document.getElementById('res-scaf-mp').textContent = `${jmlOrang} Orang (${Math.ceil(manDays)} MD)`;

  hasilScafTerakhir = {
    vol: volM3,
    kg: totalBeratKg,
    deskripsi: `Scaffolding ${P}x${L}x${T}m (${totalBatangPipa} Btg Pipa, ${clampMati} Mati, ${clampHidup} Hidup)`
  };
}

function tambahScaffoldingKeBOQ() {
  if (hasilScafTerakhir.kg <= 0) return;
  daftarRekap.push({
    deskripsi: hasilScafTerakhir.deskripsi,
    volTeks: `${hasilScafTerakhir.vol.toFixed(1)} m³`,
    beratKg: hasilScafTerakhir.kg,
    luasM2: 0
  });
  simpanDanRender();
}

hitungScaffolding();
