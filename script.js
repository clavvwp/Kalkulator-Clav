document.addEventListener("DOMContentLoaded", () => {
  const a1 = document.getElementById("angka1");
  const a2 = document.getElementById("angka2");
  const hasil = document.getElementById("hasil");
  const tombolOperator = document.querySelectorAll(".operator");
  const btnHitung = document.getElementById("hitung");
  const btnReset = document.getElementById("reset");

  let operator = null;

  tombolOperator.forEach(btn => {
    btn.addEventListener("click", () => {
      operator = btn.dataset.op;
      hasil.innerHTML = `Operator dipilih: ${operator}`;
      hasil.style.color = "#feca57";
    });
  });

  function hitung() {
    let angka1 = parseFloat(a1.value);
    let angka2 = parseFloat(a2.value);

    if (isNaN(angka1) || isNaN(angka2)) {
      hasil.innerHTML = "Masukkan angka yang valid!";
      hasil.style.color = "red";
      return;
    }

    if (!operator) {
      hasil.innerHTML = "Pilih operator dulu!";
      hasil.style.color = "orange";
      return;
    }

    if (operator === "/" && angka2 === 0) {
      hasil.innerHTML = "Tidak bisa dibagi 0!";
      hasil.style.color = "red";
      return;
    }

    let result;
    if (operator === "+") result = angka1 + angka2;
    if (operator === "-") result = angka1 - angka2;
    if (operator === "*") result = angka1 * angka2;
    if (operator === "/") result = angka1 / angka2;

    hasil.innerHTML = `Hasil: ${result}`;
    hasil.style.color = "#1dd1a1";
  }

  btnHitung.addEventListener("click", hitung);

  btnReset.addEventListener("click", () => {
    a1.value = "";
    a2.value = "";
    hasil.innerHTML = "";
    operator = null;
  });

  // Enter = hitung
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      hitung();
    }
  });
});