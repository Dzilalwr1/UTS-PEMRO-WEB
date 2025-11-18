console.log("Script Praktikum Dijalankan!");

// Ambil elemen input dari HTML
const inputNama = document.getElementById('input-nama');
const inputNIM = document.getElementById('input-nim');
const inputSemester = document.getElementById('input-semester');
const selectProdi = document.getElementById('select-prodi');
const inputEmail = document.getElementById('input-email');
const submitBtn = document.getElementById('submit-btn');

// Event listener untuk tombol Kirim Data
submitBtn.addEventListener('click', function () {
    // Ambil nilai dari input
    const namaMahasiswa = inputNama.value.trim();
    const nimMahasiswa = inputNIM.value.trim();
    const semesterMahasiswa = inputSemester.value.trim();
    const prodiMahasiswa = selectProdi.value;
    const emailMahasiswa = inputEmail.value.trim();

    // Tampilkan hasil di console log
    console.log("===== DATA MAHASISWA =====");
    console.log("Nama      :", namaMahasiswa);
    console.log("NIM       :", nimMahasiswa);
    console.log("Semester  :", semesterMahasiswa);
    console.log("Prodi     :", prodiMahasiswa);
    console.log("Email     :", emailMahasiswa);
    console.log("==========================");
});
