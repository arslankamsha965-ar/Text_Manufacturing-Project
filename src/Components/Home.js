import React, { useState } from 'react';


export default function Home(props) {
    const handleOnClick = () => {
        console.log("The Button is Clicked...");
        let newtext = text.toUpperCase();
        settext(newtext);
        props.showAlert("Text is Converted...","success ");
            document.title="UpperCase Converted";
    }
    const handleOnClickmix = () => {
        console.log("Text is mixed...");
        let mix = text.toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        settext(mix);
        props.showAlert("Text is Converted...","success ");
         document.title="Converted in Mix";
    }
    const handleOnClicklower = () => {
        let newletter = text.toLowerCase();
        settext(newletter);
        props.showAlert("Text is Converted...","success ");
         document.title="LowerCase Converted";
    }
    const handleOnClickclear = () => {
        let clears = "";
        settext(clears);
        props.showAlert("Text is Cleared...","success ");
         document.title="Clear";
    }
    const handleOnClickrepeat = () => {
        if (!text.trim()) {
            alert("Please enter some text first!");
            return;
        }

        // clean text: lowercase & remove punctuation
        let words = text.toLowerCase().replace(/[^\w\s]/g, "").split(/\s+/);

        // count frequency
        let freq = {};
        words.forEach(word => {
            if (word) {
                freq[word] = (freq[word] || 0) + 1;
            }
        });

        // find max count
        let max = Math.max(...Object.values(freq));

        // get words with that max count
        let mostRepeated = Object.keys(freq).filter(word => freq[word] === max);

        alert(`Most repeated word(s): ${mostRepeated.join(", ")} (appeared ${max} times)`);
    };
    const handleCopy=()=>{
        let copy=document.getElementById("mybox");
        copy.select();
        navigator.clipboard.writeText(copy.value);
        props.showAlert("Text is Copied...","success ");
         document.title="Text Copied";
    }
    const handleOnChange = (event) => {
        console.log("Now write the text");
        settext(event.target.value)
    }


    const [text, settext] = useState("");
    return (
        <>
            <div>
                <h3>{props.heading}</h3>
                <div className="form-floating">
                    <textarea className="form-control" value={text} onChange={handleOnChange} placeholder="Leave a comment here" id="mybox" ></textarea>
                </div>
                <div>

                    <button className="btn btn-dark mt-4 me-3" onClick={handleOnClick}>Click Here to UpperCase</button>
                    <button className="btn btn-danger mt-4 me-3" onClick={handleOnClicklower}>Click Here to LowerCase</button>
                    <button className="btn btn-warning mt-4 me-3" onClick={handleOnClickmix}>Click Here to Capitalize</button>
                    <button className="btn btn-secondary mt-4 me-3" onClick={handleOnClickclear}>Click Here to Clear</button>
                    <button className="btn btn-success mt-4 me-3" onClick={handleOnClickrepeat}>Show Most Repeated Words</button>
                    <button className="btn btn-primary mt-4 me-3" onClick={handleCopy}>Click Here to Copy</button>

                </div>
            </div>
            <div className="container mt-3">
                <h2>Your Typing Characters</h2>
                {/* this para counts the words and alphavets */}
                <p>{text.split(" ").length} Words and {text.length} Total Alphabets</p>
                <p><b>{0.010 * text.split(" ").length}</b> minutes read</p>
                <h3>Preview</h3>
                <p>{text.length>0 ? text : "Enter Text in text box to see the Preview:"}</p>
            </div>
        </>
    )
}
