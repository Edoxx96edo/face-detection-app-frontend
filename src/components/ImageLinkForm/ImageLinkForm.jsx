import React from "react";
import './ImageLinkForm.css'

const ImageLinkForm = ({onInputChange, onButtonSubmit})=>{
    return(
        <div>
            <p className="t3 tc ">This magic brain will detect faces in your picture</p>
            <div className="center ">
                <div className="pa4 center br3 w-40 shadow-5 form h2 flex items-center">
                    <input type="text" name='url' className ='f4 pa2 w-70 center h2 ' onChange={onInputChange} />
                    <button className="center w-30 grow f4 ph3 pv2 dib white bg-light-purple h2 flex items-center  " onClick={onButtonSubmit}>Detect</button>
                </div>
            </div>
        </div>
    )
}

export default ImageLinkForm