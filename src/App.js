import "./styles.css";
import {Routes, Route} from 'react-router-dom'

import Library from "./pages/Library";
import BookForm from './pages/BookForm';
import { BookProvider } from "./contexts/BookContext";
import { ButtonProvider } from "./contexts/ButtonContext";

export default function App() {

//   if (typeof(Storage) !== "undefined") {
//   console.log("localStorage is supported")
// } else {
//   console.log("localStorage is not supported")
// }

  return (
      <BookProvider>
        <ButtonProvider>
    {/* <Router> */}
      <Routes>
        <Route path="/" element={<BookForm/>}></Route>
        <Route path="/library" element={<Library/>}></Route>
      </Routes>
    {/* </Router> */}
    </ButtonProvider>
    </BookProvider>
  );
}
