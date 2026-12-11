// 1) HTML 요소 찾기
const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const count = document.getElementById("count");

// 2) 데이터: 할 일들을 배열(목록)로 보관. 각 항목은 { text: 내용, done: 완료여부 }
//    localStorage = 브라우저에 저장하는 작은 보관함. 새로고침해도 남는다.
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// 3) 저장 함수: 배열을 글자(JSON)로 바꿔 브라우저에 저장
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 4) 화면 그리기 함수: 배열을 보고 목록을 처음부터 다시 만든다
function render() {
  list.innerHTML = "";

  todos.forEach(function (todo, index) {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    // 글자를 클릭하면 완료/미완료 전환
    const span = document.createElement("span");
    span.textContent = todo.text; // textContent: 입력값을 글자로만 넣어 안전하다
    span.addEventListener("click", function () {
      todos[index].done = !todos[index].done;
      save();
      render();
    });

    // 삭제 버튼
    const del = document.createElement("button");
    del.textContent = "삭제";
    del.className = "delete";
    del.addEventListener("click", function () {
      todos.splice(index, 1); // index 위치에서 1개 제거
      save();
      render();
    });

    li.append(span, del);
    list.appendChild(li);
  });

  const left = todos.filter(function (t) { return !t.done; }).length;
  count.textContent = "남은 할 일: " + left + "개";
}

// 5) 추가: 폼을 제출(버튼 클릭 또는 Enter)하면 실행
form.addEventListener("submit", function (event) {
  event.preventDefault(); // 폼의 기본 동작(페이지 새로고침)을 막는다
  const text = input.value.trim(); // 앞뒤 공백 제거
  if (text === "") return;         // 빈 값이면 무시

  todos.push({ text: text, done: false });
  input.value = "";
  save();
  render();
});

// 6) 페이지가 열릴 때 처음 한 번 그리기
render();
