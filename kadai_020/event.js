
const addBtn = document.getElementById('add-btn');
const message = document.getElementById('message');

addBtn.addEventListener('click', () => {
    message.textContent = 'ボタンをクリックしました';
});
