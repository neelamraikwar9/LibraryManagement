import { createContext, useContext } from 'react';
import { useState, useEffect } from 'react';
import useBookContext from "../contexts/BookContext";

const ButtonContext = createContext();

const useButtonContext = () => useContext(ButtonContext);
export default useButtonContext;

export function ButtonProvider({ children }){
    const { saved, setSaved} = useBookContext();
    console.log(saved)

    const [books, setBooks] = useState(saved);
    const [currentBook, setCurrentBook] = useState("All");

    const handleBtns = (e) => {
        let word = e.target.value;
        setCurrentBook(word);
      };


      useEffect(() => {
        if(currentBook === "All"){
            setBooks(saved)
        } else{
        const filtered = saved.filter((sav) => sav.status === currentBook || sav.status.includes(currentBook))
        setBooks(filtered);
      }
    }, [currentBook]);

    // function filterBooks(){
    //     let filtered = saved.filter((sav) => sav.status === currentBook || sav.status.includes(currentBook))
    //     {currentBook === "All" ? setBooks(saved) : filtered
    //     setBooks(filtered), []}
    //     console.log("checking filter no on the btnCon", filtered);
    //   }
    // filterBooks()

  

    console.log("checking books on butn context file.", books);

    

//     <div>
//     <button onClick={handleBtns} type="button" value="All">
//     All Books (count)
//     </button>
//     <button onClick={handleBtns} type="button" value="Read">
//     Read Books (count)
//     </button>
//     <button onClick={handleBtns} type="button" value="Unread">
//     Unread Books (count) 
//     </button>
//    </div>

   return <ButtonContext.Provider value={{ books, setBooks, handleBtns }}>
    {children}
   </ButtonContext.Provider>

}


