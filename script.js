const addBookBtn = document.querySelector(".add-book");
const bookDetails = document.querySelector(".book-details");
const formContainer = document.querySelector(".form-container");
const closeForm = document.querySelector(".close-form")
const booksContainer = document.querySelector(".books-container");

const bookForm = document.querySelector(".book-form");
const titleInput = document.querySelector(".title");
const authorInput = document.querySelector(".author");
const pagesInput = document.querySelector(".pages");
const isReadInput = document.querySelector(".checkbox");


// Loads the form for adding book details.
addBookBtn.addEventListener("click" , ()=>{
  bookDetails.classList.add("active");
  formContainer.classList.toggle("active");
  document.body.classList.add("no-scroll");
  
})

// closes the form loader earlier for adding book details.
closeForm.addEventListener("click" , ()=>{

  bookDetails.classList.remove("active"); 
  formContainer.classList.remove("active");
  document.body.classList.remove("no-scroll");
})



let myLibrary = [];

// constructor for book data.
class book {
    constructor(title , author , pages , read){
        this.title = title;
        this.author = author;
        this.pages = pages ; 
        this.read = read ;
    }
}

// adds book to array and save in local storage.
function addBook(book){
  myLibrary.push(book);
  saveLibrary();
  displayBooks();  
}

// saves data in local storage.
function saveLibrary(){
  localStorage.setItem("myLibrary" , JSON.stringify(myLibrary))
 
}

// loads data from local storage if available or stored earlier.
function loadLibrary(){
  const storedLibrary = localStorage.getItem("myLibrary");
  if(storedLibrary){
    myLibrary = JSON.parse(storedLibrary);
  }else{
    myLibrary = []
  }
  
}

// handles submition of form.
bookForm.addEventListener("submit",(e)=>{
 e.preventDefault();

  let title = titleInput.value;
  let author = authorInput.value;
  let pages = pagesInput.value;
  let isRead = isReadInput.checked;

  let newBook = new book (title , author , pages , isRead);
  addBook(newBook);
  
  
  bookForm.reset();
  
  document.body.classList.remove("no-scroll");
  bookDetails.classList.remove("active"); 
  formContainer.classList.remove("active");



   
});
loadLibrary();  
saveLibrary();
displayBooks();



// function to display books on DOM.
  function displayBooks(){
    booksContainer.innerHTML="";

    myLibrary.forEach((book , index) =>{
      const bookShelf = document.createElement("div");
      const removeBookContainer= document.createElement("div");
      const removeBook = document.createElement("p");
      const bookHeading = document.createElement("h2");
      const titleData = document.createElement("p");
      const authorData = document.createElement("p");
      const pagesData = document.createElement("p");
      const isReadData = document.createElement("p")
      bookShelf.classList.add("book-shelf");
      isReadData.classList.add("read-status");
      removeBookContainer.classList.add("remove-book-container");
      removeBook.classList.add("remove-book");

      bookShelf.dataset.index = index;

      removeBook.textContent = `X`
      bookHeading.textContent = `Book # ${index+1}`
      titleData.textContent = `Title : ${book.title}`;
      authorData.textContent = `Author : ${book.author}`;
      pagesData.textContent = `Pages : ${book.pages}`;
      isReadData.textContent = book.read? `Status : Read`:`Status : Not Read`;

      booksContainer.appendChild(bookShelf);
      bookShelf.append(removeBookContainer,bookHeading,titleData,authorData,pagesData,isReadData); 
      removeBookContainer.appendChild(removeBook); 

          // remove book from array and refresh displayed books.
         removeBook.addEventListener("click" , ()=>{
          myLibrary.splice(index , 1);
          
          saveLibrary();
          displayBooks();
         })

          // toggles read status of a pre-added book.
          isReadData.addEventListener("click", ()=>{
          myLibrary[index].read = !myLibrary[index].read;

          saveLibrary();
          displayBooks();
  })
    })
  }