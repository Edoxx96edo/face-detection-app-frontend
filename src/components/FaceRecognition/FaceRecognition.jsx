import React from "react";
import "./FaceRecognition.css"

const FaceRecognition = ({imageUrl, box})=>{

    

    return(
        <div className="center  block ma ">
            <div className="absolute  mt2  ">
                <img id="inputimage"className="mb1"  src={imageUrl} alt=""  />
                <div className="boundingBox" style={{ left: box.leftCol, top : box.topRow, right: box.rightCol,
                 bottom: box.bottomRow}}></div>
            </div>

        </div>
    )

}
export default FaceRecognition