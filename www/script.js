const STORAGE_KEY = 'web_library_books_v1';
let books = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const form = document.getElementById('bookForm');
const titleInput = document.getElementById('titleInput');
const borrowerInput = document.getElementById('borrowerInput');
const bookList = document.getElementById('bookList');

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  render();
}

function render() {
  bookList.innerHTML = '';

  if (books.length === 0) {
    bookList.innerHTML = '<li class="py-6 text-center text-slate-400">ยังไม่มีรายการหนังสือ</li>';
    return;
  }

  books.forEach((book, index) => {
    const li = document.createElement('li');
    li.className = 'py-3 px-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3';

    const statusHtml = book.borrower
      ? `<span class="text-amber-600 text-sm">ถูกยืมโดย: ${book.borrower}</span>`
      : `<span class="text-emerald-600 text-sm">ว่าง</span>`;

    const actionBtn = book.borrower
      ? `<button onclick="returnBook(${index})" class="bg-amber-500 hover:bg-amber-600 text-white text-sm px-3 py-1.5 rounded-lg">คืน</button>`
      : `<button onclick="borrowBook(${index})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-3 py-1.5 rounded-lg">ยืม</button>`;

    li.innerHTML = `
      <div>
        <div class="font-medium">${book.title}</div>
        <div>${statusHtml}</div>
      </div>
      <div class="flex gap-2">
        ${actionBtn}
        <button onclick="deleteBook(${index})" class="bg-rose-100 hover:bg-rose-200 text-rose-600 text-sm px-3 py-1.5 rounded-lg">ลบ</button>
      </div>
    `;
    bookList.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const borrower = borrowerInput.value.trim();
  if (!title) return;

  books.unshift({ title, borrower });
  titleInput.value = '';
  borrowerInput.value = '';
  saveAndRender();
});

window.borrowBook = (index) => {
  const name = prompt('กรอกชื่อผู้ยืม:');
  if (!name || !name.trim()) return;
  books[index].borrower = name.trim();
  saveAndRender();
};

window.returnBook = (index) => {
  books[index].borrower = '';
  saveAndRender();
};

window.deleteBook = (index) => {
  books.splice(index, 1);
  saveAndRender();
};

render();
