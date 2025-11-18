document.addEventListener('DOMContentLoaded', function() {
    // Jelaskan Kodingan ini apa 
    // Fungsi ini jalan pas semua elemen HTML sudah dimuat. Jadi script baru aktif setelah halaman siap digunakan.

    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');
    // Jelaskan Kodingan ini apa 
    // Tiga variabel ini buat ngambil elemen HTML:
    // - display → layar kalkulator
    // - statusImage → gambar status (normal, sukses, error)
    // - buttons → semua tombol kalkulator (class .btn-calc)

    const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator+Siap';
    const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
    const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';
    /**
      Jelaskan Kodingan ini apa 
      Fungsi ini buat ngatur gambar status di bawah kalkulator.
      Kalau state = "success" → ganti ke gambar sukses.
      Kalau state = "error" → ganti ke gambar error.
      Kalau selain itu → tampilkan gambar normal.
     */
    function changeImage(state) {
        if (state === 'success') {
            statusImage.src = imgSuccess;
            statusImage.alt = "Perhitungan Sukses";
        } else if (state === 'error') {
            statusImage.src = imgError;
            statusImage.alt = "Error Perhitungan";
        } else {
            // Jelaskan Kodingan ini apa 
            // Kalau tidak ada kondisi khusus, gambar balik ke tampilan normal (awal).
            statusImage.src = imgNormal;
            statusImage.alt = "Status Kalkulator";
        }
    }

    /**
      Jelaskan Kodingan ini apa 
      Fungsi ini buat menghapus semua isi di layar kalkulator (display)
      dan mengembalikan gambar status ke mode normal.
     */
    function clearDisplay() {
        display.value = '';
        changeImage('normal'); // Memanggil function untuk merubah gambar
    }

    /**
      Jelaskan Kodingan ini apa 
      Fungsi buat menghapus satu karakter terakhir di layar kalkulator.
      Mirip tombol "DEL" pada kalkulator biasa.
     */
    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    /**
      Jelaskan Kodingan ini apa 
      Fungsi ini buat menambahkan angka atau simbol ke layar kalkulator
      sesuai tombol yang ditekan user.
     */
    function appendToDisplay(value) {
        display.value += value;
    }

    /**
      Jelaskan Kodingan ini apa 
      Fungsi utama buat ngitung hasil kalkulator.
      Mengecek input, menghitung dengan eval(), dan menampilkan hasil atau error.
     */
    function calculateResult() {
        // Jelaskan Kodingan ini apa 
        // Mengecek kalau layar kosong → tampilkan pesan error dan ubah gambar ke error.
        if (display.value === '') {
            changeImage('error');
            display.value = 'Kosong!';
            // Jelaskan Kodingan ini apa 
            // Hapus tampilan otomatis setelah 1,5 detik supaya kembali bersih.
            setTimeout(clearDisplay, 1500);
            return;
        }
        try {
            // Jelaskan Kodingan ini apa 
            // Proses perhitungan dilakukan pakai eval().
            // Tapi tanda % diganti jadi /100 supaya bisa diproses sebagai persen.
            let result = eval(display.value.replace(/%/g, '/100')); 
            
            // Jelaskan Kodingan ini apa 
            // Mengecek apakah hasil perhitungan valid (bukan tak hingga atau NaN).
            // Kalau valid → tampilkan hasil + ubah gambar jadi sukses.
            if (isFinite(result)) {
                display.value = result;
                changeImage('success'); // Jelaskan Kodingan ini apa 
                // Mengubah gambar status jadi hijau (berhasil)
            } else {
                throw new Error("Hasil tidak valid");
            }
        } catch (error) {
            console.error("Error kalkulasi:", error);
            display.value = 'Error';
            changeImage('error'); // Jelaskan Kodingan ini apa 
            // Menampilkan gambar merah (error) dan membersihkan layar setelah 1.5 detik.
            setTimeout(clearDisplay, 1500);
        }
    }

    // Jelaskan Kodingan ini apa 
    // Bagian ini untuk memberi event klik ke setiap tombol kalkulator.
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');
            // Jelaskan Kodingan ini apa 
            // Mengecek tombol mana yang ditekan berdasarkan atribut data-value.
            switch(value) {
                case 'C':
                    // Jelaskan Kodingan ini apa 
                    // Tombol "C" → menghapus seluruh tampilan.
                    clearDisplay();
                    break;
                case 'DEL':
                    // Jelaskan Kodingan ini apa 
                    // Tombol "DEL" → menghapus 1 karakter terakhir.
                    deleteLastChar();
                    break;
                case '=':
                    // Jelaskan Kodingan ini apa 
                    // Tombol "=" → memproses hasil perhitungan.
                    calculateResult();
                    break;
                default:
                    // Jelaskan Kodingan ini apa 
                    // Kalau gambar status masih sukses/error, layar dibersihkan dulu.
                    // Setelah itu tambahkan nilai tombol ke layar.
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Jelaskan Kodingan ini apa 
    // Event listener untuk keyboard. Jadi kalkulator bisa dikontrol pakai keyboard juga.
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            // Kalau user ngetik angka atau operator, tambahkan ke layar.
            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault();
        } else if (key === 'Enter' || key === '=') {
            // Tekan Enter atau "=" → hitung hasil.
            calculateResult();
            e.preventDefault();
        } else if (key === 'Backspace') {
            // Tekan Backspace → hapus karakter terakhir.
            deleteLastChar();
            e.preventDefault();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            // Tekan Escape atau huruf C → hapus semua (clear).
            clearDisplay();
            e.preventDefault();
        }
    });
});