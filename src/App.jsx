import { useState, useEffect } from 'react'; // Importing the necessary hooks
import './css/App.css'; // Importing the CSS file for styling

function App() {

  // Creating the useState Hooks components
 let [pass,setPass] = useState("");
 let [rangeVal, setRangeVal] = useState(10);
 let [isNumAllowed, setIsNumAllowed] = useState(false);
 let [isSpCharAllowed, setIsSpCharAllowed] = useState(false);

 // creating the variable strings for holding the password generation content
 let alphaStr = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM";
 const num = "1234567890";
 const spChar = "~!@#$%^&*()_+-=`[]{}|;:,.<>?";


 useEffect(() => { // Calling use Effect
  let passStr = ''; // initializing the empty password string

  if (isNumAllowed) { // adding numbers if asked
    alphaStr = alphaStr + num;
  }

  if (isSpCharAllowed) { // adding special characters if asked
    alphaStr = alphaStr + spChar;
  }

    // logic for generating the password
   for (let index = 0; index < rangeVal; index++) {
    let randNum = Math.random();
    let randInd = randNum * alphaStr.length;
    let charToAdd = alphaStr.charAt(randInd);
    passStr = passStr + charToAdd;
  }
  setPass(passStr) // updating the password value
 }
 , [ rangeVal, isNumAllowed, isSpCharAllowed] ) // dependency array

 async function copyText(val) { // function/logic to copy the password to the clipboard
  try {
    await navigator.clipboard.writeText(val);
    console.log("Text copied!");
    alert("Text is Copied");
  } catch (err) {
    console.error("Failed to copy:", err);
  }
}


  return (
    <>
      <h1>Password Generator Using ReactJS</h1>
      <div className="box">
        <input type="text"
          value={pass}
          readOnly
        />
        <button onClick={()=> copyText(pass)}>Copy</button>

        <br /><br />
        <div className="options-flex">
        <input type="range" id='length'
        min={0}
        max={50}
        value={rangeVal}
        onChange={(e)=>setRangeVal(e.target.value)}
        />
        <label htmlFor="length">Length: {rangeVal}</label>

        <input type="checkbox" id="numbers" 
        onChange={(e)=> setIsNumAllowed(e.target.checked)}
        />
        <label htmlFor="numbers">Numbers</label>

        <input type="checkbox" id="spChar"
        onChange={(e)=> setIsSpCharAllowed(e.target.checked)}
        />
        <label htmlFor="spChar">Special Character</label>
        </div>
      </div>
    </>
  )
}

export default App;
