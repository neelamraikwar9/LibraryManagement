import useBookContext from "../contexts/BookContext";
import useButtonContext from "../contexts/ButtonContext"
import { useEffect, useState} from "react";

export default function Library() {
  const { data, setData, saved, setSaved } = useBookContext();
  const { books, setBooks, handleBtns} = useButtonContext();
  
  useEffect(() => {
    const storedData = localStorage.getItem("bookData");
    // console.log("storedData to checkjkflkdjflk", storedData);
    if (storedData) {
      setSaved(JSON.parse(storedData));
      // console.log("on 16 saved data i skldjkdfjkdjfkfdj", saved);
    }
  }, []);

  const handleDelete = (title) => {
    console.log("checking book id on 20 dkfjkdfffffffffff", title)

    const updatedItems = saved.filter((book) => book.title !== title);
    setSaved(updatedItems)
    console.log("checking updated items in the array.", updatedItems)

    localStorage.setItem("bookData", JSON.stringify(updatedItems));

    window.location.reload();
  };


  const [toggle, setToggle] = useState(true);
  // const handleClick = () => {
  //   const btnName = data.filter((sav) => sav.status === "Read" : Unread )
  //   setToggle()
  // }

  const toggleStatus = (title) => {
    console.log("checking toggle status: ", toggleStatus)
  const updatedBooks = saved.map((book) => {
    if(book.title === title){
    return {...book, status: book.status === "Read" ? "Unread" : "Read"};
    }
    else{
    return book;
    }
  })
  setToggle(updatedBooks);
  localStorage.setItem('bookData', JSON.stringify(updatedBooks))

  window.location.reload();
  };

  

  return (
    <>
      <h1>AllBooks</h1>

<div className="containerr">
   <ul className="buttons">
    <button onClick={handleBtns} type="button" value="All">
    All Books ({saved.length})
    </button>
    <button onClick={handleBtns} type="button" value="Read">
    Read Books ({saved.filter((book) => book.status === "Read").length})
    </button>
    <button onClick={handleBtns} type="button" value="Unread">
    Unread Books ({saved.filter((book) => book.status === "Unread").length}) 
    </button>
    </ul>
   </div>


      <div>
        {books.length < 0 ? "No books found" : books.map((sav) => (
          <ul key={sav.title}>
            <li>
              <p>Title: {sav.title}</p>
              <p>Author: {sav.author}</p> 
              <p>Status: {sav.status}</p>{" "}
              {
                <button
                  onClick={() => handleDelete(sav.title)}
                >
                  Delete
                </button>
              }
              <button onClick={() => toggleStatus(sav.title)}>{sav.status === "Read" ? "Mark Unread" : "Mark Read"}</button>
            </li>
          </ul>
        ))}
      </div>
      </>
  );
}


