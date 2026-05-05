console.log("Cek halo GUYSSS!!");

document.addEventListener("DOMContentLoaded", function () {

    let a1 = document.getElementById("angka1");
    let a2 = document.getElementById("angka2");
    let hasil = document.getElementById("hasilKalkulator");

    function hitung(operator) {
        let angka1 = parseFloat(a1.value);
        let angka2 = parseFloat(a2.value);

        if (isNaN(angka1) || isNaN(angka2)) {
            hasil.innerHTML = "Masukkan angka yang valid!";
            hasil.style.color = "red";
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
        hasil.style.color = "green";
    }

    document.getElementById("tambah").addEventListener("click", () => hitung("+"));
    document.getElementById("kurang").addEventListener("click", () => hitung("-"));
    document.getElementById("kali").addEventListener("click", () => hitung("*"));
    document.getElementById("bagi").addEventListener("click", () => hitung("/"));

});