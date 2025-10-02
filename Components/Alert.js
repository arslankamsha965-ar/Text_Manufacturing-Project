import React from 'react'

function Alert(props) {
    const capitalize=(word)=>{
        const ist=word.toLowerCase();
        return ist.charAt(0).toUpperCase()+ ist.slice(1);
    }
    return (
        props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
           <strong>{capitalize(props.alert.type)}</strong>{props.alert.msg}
        </div>
    )
}

export default Alert
