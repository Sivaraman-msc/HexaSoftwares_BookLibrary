let history = JSON.parse(localStorage.getItem('borrowHistory')) || [];

const historyList = document.getElementById('historyList');

function renderHistory() {
    historyList.innerHTML = '';
    if (history.length === 0) {
        historyList.innerHTML = "<li>No borrowing history available.</li>";
        return;
    }
    history.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = entry;
        historyList.appendChild(li);
    });
}

renderHistory();
