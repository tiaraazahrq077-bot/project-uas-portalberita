/* =========================================================
   jquery-app.js
   Fitur: AJAX ($.ajax & $.get), selector, .text() .html() .val(),
          .append() .remove(), efek (fadeIn, fadeOut, slideToggle),
          event (click, dblclick, mouseenter, mouseleave, keyup,
          focus, blur) dan .on() untuk elemen dinamis
   ========================================================= */
$(function () {
  "use strict";

  var KUNCI_BACA = "wartaUnpam_baca";
  var semuaBerita = [];          // array hasil AJAX
  var kategoriAktif = "Semua";
  var daftarBaca = [];           // array id berita yang disimpan

  // ---------- Daftar baca (localStorage) ----------
  try {
    daftarBaca = JSON.parse(localStorage.getItem(KUNCI_BACA)) || [];
  } catch (e) {
    daftarBaca = [];
  }

  function simpanBaca() {
    try { localStorage.setItem(KUNCI_BACA, JSON.stringify(daftarBaca)); } catch (e) { /* abaikan */ }
  }

  function cariBerita(id) {
    for (var i = 0; i < semuaBerita.length; i++) {
      if (semuaBerita[i].id === id) { return semuaBerita[i]; }
    }
    return null;
  }

  // ---------- AJAX 1: muat berita dari JSON ($.ajax) ----------
  function muatBerita() {
    $("#status-berita").removeClass("ok gagal").text("Memuat berita...");
    $("#daftar-berita").empty();

    $.ajax({
      url: "data/berita.json",
      method: "GET",
      dataType: "json",
      cache: false,
      success: function (data) {
        semuaBerita = data.berita;
        buatFilterKategori();
        renderBerita();
        $("#stat-berita").text(semuaBerita.length);
        $("#status-berita").addClass("ok").text("Berhasil memuat " + semuaBerita.length + " berita dari berita.json.");
        tampilToast("Data berita berhasil dimuat.", "sukses");
        renderDaftarBaca();
      },
      error: function (xhr, status, err) {
        $("#status-berita").addClass("gagal").text(
          "Data berita gagal dimuat (" + (err || status) + "). Jalankan website lewat server lokal, misalnya ekstensi Live Server di VS Code atau GitHub Pages, lalu klik Muat ulang data."
        );
        tampilToast("Gagal memuat data berita.", "error");
      }
    });
  }

  // ---------- AJAX 2: muat pengumuman ($.get) ----------
  function muatPengumuman() {
    $("#status-pengumuman").removeClass("ok gagal").text("Memuat pengumuman...");

    $.get("data/pengumuman.json", function (data) {
      var $wadah = $("#daftar-pengumuman").empty();

      $.each(data.pengumuman, function (i, p) {
        var kelas = p.penting ? "acc-item penting" : "acc-item";
        var $item = $("<div>").addClass(kelas);
        var $judul = $("<button>").attr({ type: "button", "aria-expanded": "false" }).addClass("acc-title")
          .html("<span></span><small></small>");
        $judul.find("span").text(p.judul);
        $judul.find("small").text(p.tanggal);
        var $isi = $("<div>").addClass("acc-body").text(p.isi);
        $item.append($judul, $isi);
        $wadah.append($item);
      });

      $("#stat-pengumuman").text(data.pengumuman.length);
      $("#status-pengumuman").addClass("ok").text("Berhasil memuat " + data.pengumuman.length + " pengumuman.");
    }, "json").fail(function () {
      $("#status-pengumuman").addClass("gagal").text("Pengumuman gagal dimuat. Pastikan file data/pengumuman.json tersedia dan website dibuka lewat server lokal.");
    });
  }

  // ---------- Render ----------
  function buatFilterKategori() {
    var sudah = ["Semua"];
    for (var i = 0; i < semuaBerita.length; i++) {
      var kat = semuaBerita[i].kategori;
      if (sudah.indexOf(kat) !== -1) { continue; }
      sudah.push(kat);
      $("#filter-kategori").append(
        $("<button>").attr({ type: "button", "data-kategori": kat }).addClass("filter-btn").text(kat)
      );
    }
  }

  function renderBerita() {
    var kata = $.trim($("#cari-berita").val()).toLowerCase();
    var $grid = $("#daftar-berita").empty();
    var jumlah = 0;

    $.each(semuaBerita, function (i, b) {
      if (kategoriAktif !== "Semua" && b.kategori !== kategoriAktif) { return; }
      if (kata !== "" && b.judul.toLowerCase().indexOf(kata) === -1) { return; }
      jumlah++;

      var simpan = daftarBaca.indexOf(b.id) !== -1 ? " tersimpan" : "";
      var $kartu = $("<article>").addClass("news-card" + simpan).attr({ "data-id": b.id, tabindex: 0 });
      $kartu.append($("<img>").attr({ src: b.gambar, alt: "Ilustrasi berita: " + b.judul, loading: "lazy" }));
      var $body = $("<div>").addClass("news-body");
      $body.append($("<span>").addClass("tag").text(b.kategori));
      $body.append($("<h3>").text(b.judul));
      $body.append($("<p>").text(b.ringkasan));
      $body.append($("<p>").addClass("meta").text(b.tanggal + " | " + b.penulis));
      $kartu.append($body);
      $grid.append($kartu);
    });

    if (jumlah === 0) {
      $grid.html("<p class='empty'>Tidak ada berita yang cocok dengan pencarian atau kategori ini.</p>");
    }
  }

  function renderDaftarBaca() {
    var $list = $("#list-baca").empty();
    $.each(daftarBaca, function (i, id) {
      var b = cariBerita(id);
      if (!b) { return; }
      var $li = $("<li>").attr("data-id", id);
      $li.append($("<span>").text(b.judul));
      $li.append($("<button>").attr("type", "button").addClass("hapus-baca").text("Hapus"));
      $list.append($li);
    });
    $("#badge-simpan").text(daftarBaca.length);
    $("#kosong-baca").toggle(daftarBaca.length === 0);
  }

  // ---------- Event: filter kategori (elemen dinamis, pakai .on) ----------
  $("#filter-kategori").on("click", ".filter-btn", function () {
    $(".filter-btn").removeClass("aktif");
    $(this).addClass("aktif");
    kategoriAktif = $(this).data("kategori");
    renderBerita();
  });

  // ---------- Event: cari berita (keyup, focus, blur) ----------
  $("#cari-berita")
    .keyup(function () { renderBerita(); })
    .focus(function () { $(this).addClass("fokus"); })
    .blur(function () { $(this).removeClass("fokus"); });

  
  // ---------- Event: kartu berita ----------
  $("#daftar-berita")
    .on("mouseenter", ".news-card", function () {
      $(this).addClass("sorot");
    })
    .on("mouseleave", ".news-card", function () {
      $(this).removeClass("sorot");
    })
    .on("click", ".news-card", function (e) {
      // Jangan buka modal jika klik merupakan bagian double-click
      var kartu = this;

      if (kartu.timerKlik) {
        clearTimeout(kartu.timerKlik);
        kartu.timerKlik = null;
        return;
      }

      kartu.timerKlik = setTimeout(function () {
        bukaDetail($(kartu).data("id"));
        kartu.timerKlik = null;
      }, 250);
    })
    .on("keydown", ".news-card", function (e) {
      if (e.key === "Enter") {
        bukaDetail($(this).data("id"));
      }
    })
    .on("dblclick", ".news-card", function () {
      var id = $(this).data("id");
      var posisi = daftarBaca.indexOf(id);

      if (posisi === -1) {
        daftarBaca.push(id);
        $(this).addClass("tersimpan");
        tampilToast("Berita berhasil disimpan ke Daftar Baca.", "sukses");
      } else {
        daftarBaca.splice(posisi, 1);
        $(this).removeClass("tersimpan");
        tampilToast("Berita dihapus dari Daftar Baca.");
      }

      simpanBaca();
      renderDaftarBaca();
    });

  // ---------- Modal detail (.html(), fadeIn, fadeOut) ----------
  function bukaDetail(id) {
    var b = cariBerita(id);
    if (!b) { return; }
    var paragraf = "";
    $.each(b.isi, function (i, teks) {
      paragraf += "<p>" + $("<div>").text(teks).html() + "</p>";   // escape teks lalu bungkus <p>
    });
    $("#modal-isi").html(
      "<img src='" + b.gambar + "' alt='Ilustrasi berita'>" +
      "<div class='modal-content'>" +
      "<span class='tag'></span>" +
      "<h2 id='modal-judul'></h2>" +
      "<p class='meta'></p>" + paragraf +
      "<p class='meta'>Klik dua kali pada kartu di daftar untuk menyimpan berita ini.</p>" +
      "</div>"
    );
    $("#modal-isi .tag").text(b.kategori);
    $("#modal-judul").text(b.judul);
    $("#modal-isi .modal-content .meta").first().text(b.tanggal + " | " + b.penulis);
    $("#modal").fadeIn(200);
  }

  $("#modal-tutup").click(function () { $("#modal").fadeOut(200); });
  $("#modal").click(function (e) {
    if (e.target === this) { $("#modal").fadeOut(200); }
  });

  // ---------- Daftar baca: hapus (.on + .remove) ----------
  $("#list-baca").on("click", ".hapus-baca", function () {
    var $li = $(this).closest("li");
    var id = $li.data("id");
    daftarBaca = $.grep(daftarBaca, function (x) { return x !== id; });
    simpanBaca();
    $li.slideUp(200, function () {
      $(this).remove();
      renderDaftarBaca();
      renderBerita();
    });
  });

  // ---------- Accordion pengumuman (slideToggle, elemen dinamis) ----------
  $("#daftar-pengumuman").on("click", ".acc-title", function () {
    var $btn = $(this);
    $btn.next(".acc-body").slideToggle(200);
    $btn.attr("aria-expanded", $btn.attr("aria-expanded") === "true" ? "false" : "true");
  });

  // ---------- Banner info & muat ulang ----------
  $("#tutup-banner").click(function () { $("#banner-info").fadeOut(300); });
  $("#btn-muat-ulang").click(function () {
    muatBerita();
    muatPengumuman();
  });

  // ---------- Tombol kembali ke atas ----------
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 400) { $("#btn-ke-atas").fadeIn(200); }
    else { $("#btn-ke-atas").fadeOut(200); }
  });
  $("#btn-ke-atas").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  // ---------- Jalankan ----------
  muatBerita();
  muatPengumuman();
});
