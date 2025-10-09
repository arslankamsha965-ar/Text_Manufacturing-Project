import React from 'react'

function TextUtils() {
  return (
<>
<hr />

<div className="text-success">
  <hr />
</div>
<div className="d-flex align-items-center my-3">

 <img src={`${process.env.PUBLIC_URL}/logo192.png`} alt="Logo" width="100" />

<hr className="border border-danger border-2 opacity-50" />
<div>

<h4 className='mb-2'>The TextUtils Website</h4>
<p>The Amazing Website, TextUtils is a simple and useful web application built with React JS that allows users to analyze and modify text easily.
    You can perform common text operations like converting text to uppercase or lowercase, clearing text, copying text to clipboard, and removing extra spaces — all in one place.

It also includes a Dark and Light Mode toggle, giving users a comfortable viewing experience based on their preference.
TextUtils is fast, responsive, and helps improve productivity when working with large amounts of text.
</p>
</div>
</div>
<hr className="border border-primary border-3 opacity-75" />
</>
  )
}

export default TextUtils
