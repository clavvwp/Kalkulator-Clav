document.addEventListener('DOMContentLoaded', function() {

    let a1 = document.getElementById('angka1');
    let a2 = document.getElementById('angka2');
    let hasil = document.getElementById('hasilkalkulator');

    function hitung(operator){
        let angka1 = parseFloat(a1.value);
        let angka2 = parseFloat(a2.value);

        if (isNaN(angka1) || isNaN(angka2)){
            hasil.innerHTML = "Masukkan angka yang valid!";
            hasil.style.color = "red";
            return;
        }

        let result;
        
    }

})