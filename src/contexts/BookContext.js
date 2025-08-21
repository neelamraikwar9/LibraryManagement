import { createContext, useState} from 'react';
import { useContext } from 'react';

const BookContext = createContext();

const useBookContext = () => useContext(BookContext);

export function BookProvider({ children }){

    const initial = {title: "",
    author: "",
    status: "Unread",
    }

    const [data, setData] = useState(initial);
    // console.log("console just after data: ", data)

    const bookStorageData = localStorage.getItem('bookData');
    // console.log("Checking bookstorgage daakdjkfjdkf", bookStorageData)

    const [saved, setSaved] = useState(JSON.parse(bookStorageData) || [])
    // console.log(saved, "checking saved usestate")

    
    const handleInput = (e) => {
        const {name, value} = e.target;
        setData((prev) => ({...prev, [name]: value}));
        // console.log("looking setdata", data)
 
    }

    const handleSubmit = (e) => {

    e.preventDefault();
    const savedData = data;
    // console.log("checking for submitttttttt", savedData)
    setSaved((prev) => ([...prev, savedData]))
    // console.log('submitting form: ', savedData);

    const StringifyData = JSON.stringify([...saved, savedData])
    console.log("checking stringify data: ", StringifyData)
    localStorage.setItem('bookData', StringifyData)

    window.location.reload();
    }

    return <BookContext.Provider value={{data, setData, saved, setSaved, handleInput, handleSubmit}}>
        {children}
    </BookContext.Provider>
    
}

export default useBookContext;