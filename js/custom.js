$(function () {
  // $(".txt1 li:first-child").on("click", function () {
  //   $(".box2").toggleClass("on");
  // });

  // $(".txt1 li:last-child").on("click", function () {
  //   $(".box2").toggleClass("on");
  // });

  // $(document).ready(function () {
  //   $(".box2").hide();

  //   $(".txt1").click(function () {
  //     var $clickedBox = $(this).siblings(".box2");

  //     // 1. 현재 클릭된 항목을 제외하고 열려 있는 다른 모든 .box2를 slideUp으로 닫습니다.
  //     $(".box2").not($clickedBox).slideUp(500);

  //     // 2. 현재 클릭된 항목의 .box2를 열거나 닫습니다.
  //     $clickedBox.slideToggle(500);
  //   });
  // });

  $(document).ready(function () {
    $(".box2").hide();

    $(".txt1").click(function () {
      var $clickedBox = $(this).siblings(".box2");

      // 1. 현재 클릭된 박스가 닫혀 있는 상태라면 (열기 전에)
      if ($clickedBox.is(":hidden")) {
        // 다른 박스가 열려 있으면 모두 닫고, body 스크롤을 잠급니다.

        // 현재 박스를 제외한 다른 박스 닫기 (선택 사항: 원한다면 사용)
        $(".box2").not($clickedBox).slideUp(500);

        // **핵심: .box2가 열리면서 스크롤이 생기는 것을 막기 위해 body의 스크롤을 숨김**
        $("body").css("overflow-y", "hidden");

        // 박스를 엽니다.
        $clickedBox.slideDown(500, function () {
          // 애니메이션이 완료된 후, 다시 스크롤을 허용합니다. (필요하다면)
          // 만약 상세 내용이 짧아 전체 페이지 스크롤이 생기지 않는다면 이 코드가 필요 없음.
          // 만약 이 항목이 열린 후에도 페이지 스크롤이 생겨야 한다면 이 코드를 제거하세요.
          $("body").css("overflow-y", "auto");
        });

        // 2. 현재 클릭된 박스가 열려 있는 상태라면 (닫기 전에)
      } else {
        // 박스를 닫습니다.
        $clickedBox.slideUp(500, function () {
          // 애니메이션이 완료된 후, body 스크롤을 다시 허용합니다.
          $("body").css("overflow-y", "auto");
        });
      }
    });
  });
});
