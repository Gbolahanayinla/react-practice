import {useState} from "react";

function MyComponents() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [about, setAbout] = useState("");
    const [status, setStatus] = useState("");

    const handleNameChange = (event) => {
        setName(event.target.value);
    }

    const emailChange = (event) => {    
        setEmail(event.target.value);
    };

    const ageChange = (event) => {  
        setAge(event.target.value);
    };

    const aboutChange = (event) => {
        setAbout(event.target.value);
    };

    const statusChange = (event) => {
        setStatus(event.target.value);
    }

    const handleSubmit = (event) => {       
        event.preventDefault();
        console.log(`Name: ${name}, Email: ${email}, Age: ${age}, About: ${about}, Status: ${status}`
        );  
        // Handle form submission logic here
    };

    return(
        <div className="count-box">
            <input type="text" placeholder="Enter your name" value={name} onChange={handleNameChange}/>
            <h3>Name: {name}</h3>

            <input type="email" placeholder="Enter your email" value={email} onChange={emailChange}/>
            <h3>Email: {email}</h3>

            <input type="number" placeholder="Enter your age" value={age} onChange={ageChange}/>    
            <h3>Age: {age}</h3>
            
            <textarea placeholder="Enter your about" value={about} onChange={aboutChange}/>
            <h3>About: {about}</h3>

            <label>
                <input type="radio" name="status" value="Single" checked={status === "Single"} onChange={statusChange}/>
                Single
            </label>
            <label>
                <input type="radio" name="status" value="Married" checked={status === "Married"} onChange={statusChange}/>
                Married
            </label>
            <h3>Status: {status}</h3>

            <button onClick={handleSubmit} type="submit">Submit</button>
        </div>
    )
};

export default MyComponents;