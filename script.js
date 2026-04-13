// HTML要素の取得
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const categoryInput = document.getElementById("categoryInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// タスクを保存する配列（オブジェクトの配列）
let tasks = [];

// ページ読み込み時に保存済みタスクを読み込む
window.onload = function () {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    tasks.forEach(task => createTaskItem(task));
  }
};

// 追加ボタン
addBtn.addEventListener("click", addTask);

// Enterキーでも追加
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// タスクを追加する処理
function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;
  const category = categoryInput.value;

  if (text === "") return;

  const task = {
    text: text,
    done: false,
    date: date,
    category: category
  };

  createTaskItem(task);

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  dateInput.value = "";
}

// 1つのタスク(li)を作る処理
function createTaskItem(task) {
  const li = document.createElement("li");
  li.className = "flex items-center justify-between bg-gray-200 p-3 rounded";

  // 左側（チェック＋テキスト）
  const left = document.createElement("div");
  left.className = "flex items-center gap-2";

  // チェックボックス
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    updateTask(task);
    li.classList.toggle("done", task.done);
  });

  // テキスト
  const span = document.createElement("span");
  span.textContent = `${task.text}（${task.category}）`;

  // 期限
  const dateSpan = document.createElement("span");
  dateSpan.textContent = task.date ? `期限: ${task.date}` : "";
  dateSpan.className = "text-sm text-gray-600";

  left.appendChild(checkbox);
  left.appendChild(span);
  left.appendChild(dateSpan);

  // 削除ボタン
  const delBtn = document.createElement("button");
  delBtn.textContent = "削除";
  delBtn.className = "bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600";
  delBtn.addEventListener("click", () => {
    li.remove();
    deleteTask(task);
  });

  li.appendChild(left);
  li.appendChild(delBtn);

  if (task.done) {
    li.classList.add("done");
  }

  taskList.appendChild(li);
}

// 完了状態を保存に反映
function updateTask(updatedTask) {
  tasks = tasks.map(t =>
    t.text === updatedTask.text ? updatedTask : t
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// タスクを削除して保存も更新
function deleteTask(task) {
  tasks = tasks.filter(t => t.text !== task.text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

