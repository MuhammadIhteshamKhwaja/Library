# Library App

A simple and interactive web app to manage your personal library.  
Built with HTML, CSS, and JavaScript, it allows users to add, view, remove, and update books — with data saved locally in the browser using **localStorage**.

---

## Features

- Add new books with title, author, pages, and read status.
- Mark books as read or unread.
- Remove books from the library.
- Automatically save and load data using localStorage.
- Responsive and minimal user interface.

---

## How It Works

1. When the app loads, it retrieves book data from **localStorage**.
2. Each book is represented as an object inside the `myLibrary` array.
3. When you submit the book form:
   - A new `Book` object is created.
   - It’s added to the `myLibrary` array.
   - The array is saved back to **localStorage**.
4. Clicking **“X”** deletes a book.
5. Clicking the **status text** toggles between *Read* and *Not Read*.

---

## Technologies Used

- **HTML5** — structure and form elements  
- **CSS3** — layout and visual styling  
- **JavaScript (ES6)** — functionality and DOM manipulation  
- **LocalStorage API** — client-side data persistence  

---

## live preview :  

------  https://muhammadihteshamkhwaja.github.io/Library/ ------

