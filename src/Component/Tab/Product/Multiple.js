//Install
import React, { useRef, useState } from "react";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";
//Install
import { ReactComponent as Icon } from "../../../Media/Icon/015.svg";
//Install
import { ReactComponent as Close } from "../../../Media/Icon/016.svg";

//Element
function Multiple() {
    //Element
    const [Files, SETFiles] = useState([])
    //Element
    const [Photos, SETPhotos] = useState([])
    //Element
    const [Previews, SETPreviews] = useState([])
    //Element
    const Input = useRef(null)
    //Element
    const FileInput = React.useRef(null)
    //Element
    const Dialog = (e) => {
        //Element
        if (FileInput.current) {
            //Element
            FileInput.current.click()
        }
    }
    //Element
    const FileChange = (e) => {
        //Element
        const Files = Array.from(e.target.files)
        //Element
        SETFiles(Files)
        //Element
        const URLs = Files.map((file) => URL.createObjectURL(file))
        //Element
        SETPreviews(URLs)
        //Element
        const Form = new FormData()
        //Element
        Files.forEach((File) => {
            //Element
            Form.append("Photos", File)
        })
        //Element
        SETPhotos(Form)
    }
    //Element
    const RemoveImage = (Index) => {
        //Element
        URL.revokeObjectURL(Previews[Index])
        //Element
        const New = Files.filter((_, i) => i !== Index)
        //Element
        const Preview = Previews.filter((_, i) => i !== Index)
        //Element
        SETFiles(New)
        //Element
        SETPreviews(Preview)
        //Element
        const Form = new FormData()
        //Element
        New.forEach((File) => {
            //Element
            Form.append("Photos", File)
        })
        //Element
        SETPhotos(Form)
    }
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 Dropzone" },
        //Element
        React.createElement("button", { className: "d-flex justify-content-center align-items-center p-0 m-0 Center", type: "button", ref: Input, onClick: Dialog },
            //Element
            React.createElement(Icon, {})
        ),
        //Element
        React.createElement("input", { className: "d-none", type: "file", multiple: true, ref: FileInput, accept: "image/jpeg, image/png, image/jpg, image/webp, image/heic", onChange: FileChange }),
        //Element
        React.createElement("div", { className: "S6pt64 C96Q4r pEO064 a527eB ns4815" },
            //Element
            React.createElement(Row, {},
                //Element
                Previews.map((URL, Index) => {
                    //Element
                    return React.createElement(Col, { md: 1, key: Index },
                        //Element
                        React.createElement("div", { className: "S6pt64 C96Q4r pEO064 a527eB o703hf" },
                            //Element
                            React.createElement("img", { src: URL, width: "103", height: "auto" }),
                            //Element
                            React.createElement("button", { className: "S6pt64 C96Q4r pEO064 a527eB c0a4j6", type: "button", onClick: () => RemoveImage(Index) },
                                //Element
                                React.createElement(Close, {})
                            )
                        )
                    )
                })
            )
        )
    )
    //Element
    return (
        Content
    )
}
//Element
export default Multiple;