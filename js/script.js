console.log("complete");
console.log($(window).width());
console.log($(window).height());

// =========================
// 이미지 디졸브 교체 함수
// =========================

function changeImage($target, newSrc) {
  // 기존 이미지 복제
  const $oldImage = $target.clone();

  // 복제 이미지 설정
  $oldImage
    .removeAttr("id")
    .removeClass("clicked dissolve-new")
    .addClass("dissolve-old")
    .css("z-index", "10");

  // 기존 이미지 위치에 복제 이미지 배치
  $target.before($oldImage);

  // 새 이미지로 교체
  $target.attr("src", newSrc).addClass("dissolve-new");

  // 기존 이미지 제거
  $oldImage.one("animationend", function () {
    $(this).remove();
  });

  // 새 이미지 애니메이션 종료
  $target.one("animationend", function () {
    $(this).removeClass("dissolve-new");
  });
}

// =========================
// 알람시계 클릭
// =========================

$("#clock").on("click", function () {
  if ($(this).hasClass("clicked")) return;

  const $clock = $(this);

  // 고장 이미지로 전환
  changeImage($clock, "./assets/clock2.png");

  // 고장 상태 적용
  $clock.addClass("clicked");
});

// =========================
// 커피컵 클릭
// =========================

$("#cup").on("click", function () {
  if ($(this).hasClass("clicked")) return;

  const $cup = $(this);

  // 고장 이미지로 전환
  changeImage($cup, "./assets/cup2.png");

  // 고장 상태 적용
  $cup.addClass("clicked");
});

// =========================
// 휴대폰 클릭
// =========================

$("#phone1, #phone2").on("click", function () {
  const $phone1 = $("#phone1");
  const $phone2 = $("#phone2");

  // 이미 꺼진 휴대폰이면 실행하지 않음
  if ($phone1.hasClass("clicked")) return;

  // 기본 깜빡임 정지
  $phone1.addClass("clicked");
  $phone2.addClass("clicked");

  // 전환 이미지 미리 불러오기
  const flickerImages = [
    "./assets/phone2.png",
    "./assets/phone3.png",
    "./assets/phone2.png",
    "./assets/phone3.png",
    "./assets/phone2.png",
    "./assets/phone3.png",
    "./assets/phone2.png",
  ];

  flickerImages.forEach(function (src) {
    const image = new Image();
    image.src = src;
  });

  // 첫 화면 설정
  let index = 0;
  $phone1.attr("src", flickerImages[index]);

  // 깜빡임 간격
  const flickerInterval = setInterval(function () {
    index++;

    $phone1.attr("src", flickerImages[index]);

    // 마지막에는 phone2로 완전히 종료
    if (index >= flickerImages.length - 1) {
      clearInterval(flickerInterval);
    }
  }, 250);
});
