
const titleInput = document.getElementById("noteTitle");
const textInput = document.getElementById("noteText");
const addButton = document.getElementById("addNote");
const notesList = document.getElementById("notesList");
const searchInput = document.getElementById("searchInput");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editingIndex = null;

// Кнопка отмены редактирования
const cancelButton = document.createElement("button");
cancelButton.textContent = "Отмена";
cancelButton.style.background = "#555b70";
cancelButton.style.display = "none";

addButton.parentNode.appendChild(cancelButton);

// Сохранение заметок
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Очистка полей
function clearInputs() {
    titleInput.value = "";
    textInput.value = "";
    editingIndex = null;
    addButton.textContent = "Добавить заметку";
    cancelButton.style.display = "none";
}

// Отображение заметок

function displayNotes() {
    notesList.innerHTML = "";

    const query = searchInput.value.trim().toLowerCase();

    const filteredNotes = notes
        .map((note, index) => ({ note, index }))
        .filter(item =>
            item.note.title.toLowerCase().includes(query) ||
            item.note.text.toLowerCase().includes(query)
        );

    filteredNotes.forEach(({ note, index }) => {
        const card = document.createElement("div");
        card.style.background = "#222635";
        card.style.padding = "15px";
        card.style.borderRadius = "10px";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const text = document.createElement("p");
        text.textContent = note.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Редактировать";
        editButton.style.marginRight = "8px";

        editButton.addEventListener("click", () => {
            titleInput.value = note.title;
            textInput.value = note.text;
            editingIndex = index;

            addButton.textContent = "Сохранить изменения";
            cancelButton.style.display = "block";
            titleInput.focus();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.style.background = "#d95368";

        deleteButton.addEventListener("click", () => {
            notes.splice(index, 1);

            if (editingIndex === index) {
                clearInputs();
            }

            saveNotes();
            displayNotes();
        });

        card.append(title, text, editButton, deleteButton);
        notesList.appendChild(card);
    });
}
// Добавление или изменение заметки
addButton.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const text = textInput.value.trim();

    if (!title || !text) {
        alert("Заполни название и текст заметки!");
        return;
    }

    if (editingIndex !== null) {
        notes[editingIndex] = { title, text };
    } else {
        notes.push({ title, text });
    }

    saveNotes();
    displayNotes();
    clearInputs();
});

// Отмена редактирования
cancelButton.addEventListener("click", () => {
    clearInputs();
});

// Первоначальная загрузка
displayNotes();
searchInput.addEventListener("input", displayNotes);
