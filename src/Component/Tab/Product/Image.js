//Install
import React, { useRef, useState } from "react";
//Install
import Axios from "axios";
//Install
import { ReactComponent as HR92X8 } from "../../../Media/Icon/012.svg";
//Install
import { ReactComponent as VH725Q } from "../../../Media/Icon/013.svg";

//Element
function Image() {
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 mb-3 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Fotoğraf"
            ),
            //Element
            React.createElement("p", { className: "float-start w-100 p-0 m-0 mt-1 o6a700" },
                //Element
                "Sadece *.png, *.jpg ve *.jpeg Formatları Kabul Edilir."
            )
        ),
        //Element
        React.createElement("div", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 ix0q18" },
            //Element
            React.createElement("div", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 d8z4l3" },
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 kl579w" },
                    //Element
                    React.createElement("div", { className: "float-start w-auto p-0 m-0 d-block p43687" },
                        //Element
                        React.createElement(HR92X8, {})
                    ),
                    //Element
                    React.createElement("label", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 position-absolute rounded-circle f5f48j" },
                        //Element
                        React.createElement(VH725Q, {}),
                        //Element
                        React.createElement("input", { id: "Web_Upload", name: "Web_Upload", className: "d-none", type: "file", accept: ".png, .jpg, .jpeg" })
                    )
                )
            )
        )
    )
    //Element
    return (
        Content
    )
}
//Element
export default Image;