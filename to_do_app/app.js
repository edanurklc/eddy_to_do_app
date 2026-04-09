let gorevler = [];

function listele() {
  let html = "";
  for (let i = 0; i < gorevler.length; i++) {
    let bitti = gorevler[i].tamamlandi;
    html += `
      <li>
        <span class="${bitti ? 'tamamlandi' : ''}">${gorevler[i].metin}</span>
        <div class="butonlar">
          ${bitti 
            ? '<span class="yapildi-text">YAPILDI</span>' 
            : `<button class="btn-tamamla tamamlanmadi-btn" onclick="tamamlandi(${i})">TAMAMLA</button>`
          }
          <button class="btn-duzenle" onclick="GorevDuzenle(${i})">DÜZENLE</button>
          <button class="btn-sil" onclick="GorevSil(${i})">SİL</button>
        </div>
      </li>`;
  }
  document.getElementById("list").innerHTML = html;
}

function arama() {
  let MetinArama = document.getElementById("aramainput").value.toLowerCase();
  let items = document.querySelectorAll("#list li");
  items.forEach(function(li) {
    let metin = li.querySelector("span").textContent.toLowerCase();
    if (metin.includes(MetinArama)) {
      li.style.display = "flex";
    } else {
      li.style.display = "none";
    }
  });
}

function GorevEkle() {
  let gorevlerInput = document.getElementById("gorevler");
  let text = gorevlerInput.value.trim();
  if (text === "") return;
  gorevler.push({ metin: text, tamamlandi: false });
  gorevlerInput.value = "";
  kaydet();
  listele();
}

function GorevSil(i) {
  gorevler.splice(i, 1);
  kaydet();
  listele();
}

function GorevDuzenle(i) {
  let yeniMetin = prompt("Görevi düzenle:", gorevler[i].metin);
  if (yeniMetin === null || yeniMetin.trim() === "") return;
  gorevler[i].metin = yeniMetin.trim();
  kaydet();
  listele();
}

function tamamlandi(i) {
  gorevler[i].tamamlandi = !gorevler[i].tamamlandi;
  kaydet();
  listele();
}

function temizle() {
  gorevler = [];
  kaydet();
  listele();
}

function kaydet() {
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
}

function yukle() {
  let saved = localStorage.getItem("gorevler");
  if (saved !== null) {
    gorevler = JSON.parse(saved);
  }
}

yukle();
listele();