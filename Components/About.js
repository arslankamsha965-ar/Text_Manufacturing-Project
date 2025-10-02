import React, { useState } from 'react'

export default function About() {
    const [myStyle, setMyStyle] = useState({
        color: "white",
        backgroundColor: "black",
        fontWeight: "bold"
        
    })

    const [btntext, setBtnText] = useState('Enable Light Mode');
    const toggleStylemode = () => {
        if (myStyle.color === "white") {
            setMyStyle({
                color: "black",
                backgroundColor: "white",
                border: "2px solid black"
            })
            setBtnText('Enable Dark Mode');
        }
        else {
            setMyStyle({
                color: "white",
                backgroundColor: "black",
                border: "2px solid white"
            })
            setBtnText('Enable Light Mode')
        }
    }
    const toggleBluemode = () => {
        setMyStyle({
            color: "white",
            backgroundColor: "blue",
            border: "2px solid white"
        })

    }
    const toggleyellowmode=()=>{
        setMyStyle({
            color: "black",
            backgroundColor: "yellow",
            border: "2px solid white"
        })
    }
    const toggleorangemode=()=>{
        setMyStyle({
            color: "black",
            backgroundColor: "orange",
            border: "2px solid white"

        })
    }
    return (
        <>
            <div>
                <h1 className="container mb-3">About Us</h1>
                <div className="accordion accordion-flush" id="accordionFlushExample">
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne" style={myStyle}>
                                🔹 About TextUtils
                            </button>
                        </h2>
                        <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                            <div className="accordion-body" style={myStyle}>TextUtils is a simple yet powerful React-based web application designed to
                                help users format and modify their text efficiently.
                                With its clean interface and fast performance,
                                TextUtils allows users to transform their text
                                in real-time without the need for external tools.
                                It is built using modern web technologies to ensure
                                smooth interaction and user-friendly navigation.</div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                                🔹 Features and Functionality
                            </button>
                        </h2>
                        <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                            <div className="accordion-body" style={myStyle}>The application provides useful features such as converting text to
                                uppercase or lowercase, capitalizing the first letter,
                                removing extra spaces, and counting words and characters
                                instantly. These features make it especially helpful for students, writers, developers, and professionals who deal with large amounts of text. TextUtils ensures accuracy and saves time
                                by delivering instant results directly in the browser.</div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                                🔹 Purpose and Benefits
                            </button>
                        </h2>
                        <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                            <div className="accordion-body" style={myStyle}>The main goal of TextUtils is to provide users with a quick
                                and reliable tool for text manipulation.
                                Whether it’s preparing documents, cleaning up text,
                                or ensuring proper formatting,
                                TextUtils improves productivity by simplifying routine
                                text tasks. Its responsive design makes it accessible on desktop
                                and mobile devices,
                                making it a handy companion for everyday text editing needs.</div>
                        </div>
                    </div>
                </div>
                <div className="container mt-3">
                    <button type="button" onClick={toggleStylemode} className="btn btn-secondary me-3">{btntext}</button>
                    <button type="button" onClick={toggleBluemode} className="btn btn-primary me-3">Enable Blue theme</button>
                    <button type="button" onClick={toggleyellowmode} className="btn btn-warning me-3">Enable Yellow theme</button>
                    <button type="button" onClick={toggleorangemode} className="btn btn-info">Enable Orange theme</button>
                </div>
            </div>
        </>
    )
}