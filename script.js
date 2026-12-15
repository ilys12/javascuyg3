$(function () {
  function say() {
    const toplam = $('#liste li').length;
    const biten = $('#liste li.bitti').length;
    $('#toplamNot').text(toplam);
    $('#kalan').text(toplam - biten);
  }

  $('#form').on('submit', function (olay) {
    olay.preventDefault();
    const metin = $('#yeni').val().trim();
    if (metin === '') {
      $('#uyari').slideDown(200).delay(1500).slideUp(200);
      return;
    }
    const satir = $('<li></li>');
    satir.append($('<span class="metin"></span>').text(metin));
    satir.append('<button type="button" class="sil">Sil</button>');
    satir.hide().appendTo('#liste').slideDown(200);
    $('#yeni').val('').focus();
    say();
  });

  $('#liste').on('click', '.metin', function () {
    $(this).closest('li').toggleClass('bitti');
    say();
  });

  $('#liste').on('click', '.sil', function () {
    $(this).closest('li').slideUp(200, function () {
      $(this).remove();
      say();
    });
  });
});

