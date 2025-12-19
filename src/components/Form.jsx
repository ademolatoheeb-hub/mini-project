import "./Form.css";
export default function Form() { 
    return ( 
    <form className="form"> 
        <h3>Contact Us</h3> 
        <input type="text" placeholder="Your Name" /> 
        <input type="email" placeholder="Your Email" />
        <button type="submit">Submit</button>
    </form> 
    ); 
    }
