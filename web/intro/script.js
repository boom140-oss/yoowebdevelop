// HTML에서 id가 themeBtn인 버튼을 찾아 변수에 담는다
const button = document.getElementById("themeBtn");

// 버튼을 클릭했을 때 실행할 동작
button.addEventListener("click", function () {
  // body에 "dark" 클래스가 있으면 빼고, 없으면 넣는다 (스위치처럼)
  document.body.classList.toggle("dark");

  // 지금 상태에 맞게 버튼 글자를 바꾼다
  if (document.body.classList.contains("dark")) {
    button.textContent = "밝은 모드로 바꾸기";
  } else {
    button.textContent = "어두운 모드로 바꾸기";
  }
});
