import useBookContext from "../contexts/BookContext";

export default function BookForm(){

    const {data, setData, handleInput, handleSubmit} = useBookContext();
    console.log("checking data", data)

    
    // console.log("checking data", data, handleInput, handleSubmit)

    // const [data, setData] = useState({title: "",
    // author: "",
    // status: ""})

    // const handleInput = (e) => {
    //     const {name, value} = e.target;
    //     setData((prev) => ({...prev, [name]: value}));
    // }

    // const handleSubmit = (e) => {
    // e.preventDefault();

    // console.log('submitting form: ', data)
    
    // }
    

    return (
        <div>
        <h1>Book Filling Form</h1>
        
        <form onSubmit={handleSubmit}>
                <label htmlFor="titl">Title: </label>
                <input type="text" id="titl" name="title" value={data.title} onChange={handleInput}/>
                <br/>
                <br/>

                <label htmlFor="auth">Author: </label>
                <input type="text" id="auth" name="author" value={data.author} onChange={handleInput} />
                <br/>
                <br/>

                {/* <label htmlFor="stat">Status: </label>
                <select id="stat" name="status" value={data.status} onChange={handleInput} >
                <option value='Read'>Read</option>
                <option value='Unread'>Unread</option>
                </select>
                <br/>
                <br/> */}

                {/* <button onClick={() => setToggleBtn(!toggleBtn)}>{toggleBtn ? "Read" : "Unread"}</button> */}
                 <label htmlFor="check">Status (Read/Unread): </label>
                 <input
                     id="auth"
                     type="checkbox"
                     name="status"
                     checked={data.status === "Read"}
                     onChange={(e) =>
    setData({ ...data, status: e.target.checked ? "Read" : "Unread" })
  }
    />
                <br/>
                <br/>

                <button type="submit">Submit</button>
            </form>
        
        </div>

    )
}