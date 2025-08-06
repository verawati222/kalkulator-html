// fungsi untuk menambahkan angka/operator ke tampilan kalkulator
function appendValue(value) {
    //ambil elemen input dengan id 'display' lalu tambahkan nilai yang ditekan ke dalamnya
    document.getElementById("display").value += value;
}
// fungsi untuk menghapus semua isi tampilan kalkulator
function clearDisplay() {
    // mengosongkan isi dari input display
    document.getElementById("display").value = "";
}
// fungsi untuk menghapus 1 karakter dari belakang
function deleteLast() {
    //ambil isi saat ini, lalu potong 1 karakter dari belakang
    const curent = document.getElementById("display").value;
    document.getElementById("display").value = curent.slice(0,-1);
}
//fungsi untuk mwnghitunghasil ekspresi matematika 
function calculate ()  {
try{
        // Evaluasi string matematika dan tampilkan hasilnya di input display
        const result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    } catch (error) {
        //jika terjadi error (seperti sintaks salah), tampilkan pesan error
        document.getElementById("display").value = "error";
    }
}