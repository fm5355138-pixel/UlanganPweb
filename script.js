const soal = [
["Ciri website statis adalah...",["Konten berubah otomatis","Menggunakan database","Isi halaman tetap dan jarang berubah","Memerlukan login"],2],
["Website dinamis memiliki karakteristik...",["Tidak menggunakan server","Kontennya dapat berubah sesuai data dan interaksi pengguna","Tidak menggunakan bahasa pemrograman","Selalu HTML saja"],1],
["Fungsi utama PHP dalam pengembangan web adalah...",["Mengatur jaringan","Membuat desain grafis","Memproses data di sisi server","Membuat animasi"],2],
["Penulisan variabel PHP yang benar...",["varNama='Budi'","$nama='Budi'","nama$='Budi'","int nama"],1],
["Tipe data dari '90' adalah...",["integer","float","string","boolean"],2],
["array_merge() digunakan untuk...",["Menghapus array","Menggabungkan array","Mengurutkan array","Menyalin array"],1],
["Hasil true && false adalah...",["true","false","1","error"],1],
["Hasil 5.5 + 2.3 adalah...",["7","7.8","8.5","6.8"],1],
["sqrt(49) menghasilkan...",["6","7","8","49"],1],
["Hasil 8 * 2 adalah...",["4","8","10","16"],3],
["Tipe data hasil 5 + 2.5 adalah...",["String","Boolean","Float","Array"],2],
["Login berhasil jika...",["User dan password sesuai","Password kosong","User kosong","Server mati"],0],
["switch digunakan untuk...",["Perulangan","Pilihan kondisi","Array","Database"],1],
["Perulangan yang tepat mencetak 1-10...",["if","switch","for/while","function"],2],
["Output for 1 sampai 3...",["123","321","0123","111"],0],
["Akses hanya dalam class...",["public","static","private","extends"],2],
["Constructor dipanggil...",["Saat objek dibuat","Saat objek dihapus","Saat logout","Saat query"],0],
["Polymorphism berarti...",["Banyak bentuk method","Database","Array","Variabel"],0],
["Overriding adalah...",["Menghapus class","Menimpa method parent","Membuat tabel","Menambah variabel"],1],
["Keyword static berfungsi...",["Membuat objek","Akses tanpa objek","Hapus data","Menutup class"],1],
["mysqli_connect() digunakan untuk...",["Koneksi DB","Hapus DB","Query","Session"],0],
["Pengecekan error koneksi...",["mysqli_query","mysqli_connect_error","mysqli_fetch_assoc","mysqli_close"],1],
["Prepared Statement membantu...",["Mempercepat internet","Mencegah SQL Injection","Hapus tabel","Tambah RAM"],1],
["Data tidak tampil bisa karena...",["Query SELECT salah","Mouse rusak","Monitor mati","Keyboard rusak"],0],
["SQL Injection adalah...",["Backup DB","Manipulasi query SQL","Import data","Export data"],1],
["Session login digunakan untuk...",["Menyimpan status login","Hapus data","Cetak laporan","Upload file"],0],
["POST lebih aman karena...",["Data tampil di URL","Data tidak tampil di URL","Tidak kirim data","Lebih lambat"],1],
["Password sebaiknya...",["Disimpan biasa","Hashing password","Di txt","Huruf besar"],1],
["Risiko GET adalah...",["Data terlihat di URL","Tidak bisa kirim data","Error","Tidak didukung"],0],
["Perbedaan GET dan POST...",["GET tampil di URL","POST tampil di URL","Sama saja","GET lebih aman"],0],
["CRUD untuk mengubah data...",["Create","Read","Update","Delete"],2],
["Redirect digunakan untuk...",["Hapus data","Pindah halaman","Tutup browser","Buat tabel"],1],
["htmlspecialchars() digunakan untuk...",["Amankan input HTML","Hapus data","Session","Database"],0],
["Parameter URL tidak aman berisiko...",["SQL Injection","Printer rusak","Monitor mati","Tidak ada"],0],
["Query membaca data adalah...",["INSERT","UPDATE","DELETE","SELECT"],3],
["XSS terjadi ketika...",["Script berbahaya dijalankan","DB penuh","Internet lambat","Browser tertutup"],0],
["SELECT * FROM siswa berfungsi...",["Tambah data","Hapus data","Tampilkan semua data","Update data"],2],
["Dampak SQL Injection pada UPDATE...",["Manipulasi data","Internet cepat","Printer rusak","Tidak ada"],0],
["Sebelum menghapus data...",["Langsung hapus","Konfirmasi pengguna","Logout","Tutup browser"],1],
["Debugging query terbaik...",["Abaikan error","Hapus DB","Periksa pesan error","Restart PC"],2]
];

const form=document.getElementById('quiz');

soal.forEach((s,i)=>{
 let html=`<div class="soal" id="soal${i}"><b>${i+1}. ${s[0]}</b><br>`;
 s[1].forEach((o,j)=>{
   html+=`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label><br>`;
 });
 html+="</div>";
 form.innerHTML+=html;
});

function cekNilai(){
 let benar=0;
 soal.forEach((s,i)=>{
   let pilih=document.querySelector(`input[name=q${i}]:checked`);
   let box=document.getElementById(`soal${i}`);
   box.classList.remove('benar','salah');
   if(pilih){
      if(Number(pilih.value)===s[2]){
        benar++;
        box.classList.add('benar');
      }else{
        box.classList.add('salah');
      }
   }
 });
 let nilai=(benar/40*100).toFixed(0);
 document.getElementById('hasil').innerHTML=`Benar ${benar}/40<br>Nilai: ${nilai}`;
}

function lihatKunci(){
 alert
 ("Kunci: 1C,2B,3C,4B,5C,6B,7B,8B,9B,10D,11C,12A,13B,14C,15A,16C,17A,18A,19B,20B,21A,22B,23B,24A,25B,26A,27B,28B,29A,30A,31C,32B,33A,34A,35D,36A,37C,38A,39B,40C");
}