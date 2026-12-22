//Install
import React, { useRef, useState } from "react";
//Install
import Axios from "axios";
//Install
import { ReactComponent as HR92X8 } from "../../../Media/Icon/012.svg";
//Install
import { ReactComponent as VH725Q } from "../../../Media/Icon/013.svg";

//Element
function Upload() {
    //Element
    const FileInputRef = useRef(null)
    //Element
    const ButtonRef = useRef(null)
    //Element
    const SVGRef = useRef(null)
    //Element
    const ImageRef = useRef(null)
    //Element
    const [SelectedFile, SetSelectedFile] = useState(null)
    //Element
    const [FileName, SetFileName] = useState("")
    //Element
    const ConvertToWebP = (SourceFile) => {
        //Element
        return new Promise((Resolve, Reject) => {
            //Element
            const Img = new Image()
            //Element
            const ObjectURL = URL.createObjectURL(SourceFile)
            //Element
            Img.onload = () => {
                //Element
                const Canvas = document.createElement("canvas")
                //Element
                Canvas.width = Img.naturalWidth
                //Element
                Canvas.height = Img.naturalHeight
                //Element
                const CTX = Canvas.getContext("2d")
                //Element
                CTX.drawImage(Img, 0, 0)
                //Element
                URL.revokeObjectURL(ObjectURL)
                //Element
                Canvas.toBlob(
                    //Element
                    (WebPBlob) => {
                        //Element
                        if (!WebPBlob) {
                            //Element
                            Resolve(SourceFile)
                            //Element
                            return
                        }
                        //Element
                        const BaseName = SourceFile.name.replace(/\.[^/.]+$/, "")
                        //Element
                        const WebPFile = new window.File([WebPBlob], `${BaseName}.webp`, { type: "image/webp" })
                        //Element
                        Resolve(WebPFile)
                    },
                    //Element
                    "image/webp",
                    0.90
                )
            }
            //Element
            Img.onerror = () => {
                //Element
                URL.revokeObjectURL(ObjectURL)
                //Element
                Reject(new Error("Görsel Yüklenemedi."))
            }
            //Element
            Img.src = ObjectURL
        })
    }
    //Element
    const Dialog = () => {
        //Element
        FileInputRef.current?.click()
    }
    //Element
    const FileUpload = async (e) => {
        //Element
        sessionStorage.removeItem("Image_0")
        //Element
        const SourceFile = e.target.files?.[0]
        //Element
        if (!SourceFile) return
        //Element
        SetSelectedFile(SourceFile)
        //Element
        SetFileName(SourceFile.name)
        //Element
        if (SVGRef.current) SVGRef.current.classList.add("d-none")
        //Element
        if (ImageRef.current) ImageRef.current.classList.remove("d-none")
        //Element
        if (ButtonRef.current) ButtonRef.current.src = URL.createObjectURL(SourceFile)
        //Element
        try {
            //Element
            const WebPFile = await ConvertToWebP(SourceFile)
            //Element
            const Form = new FormData()
            //Element
            Form.append("image", WebPFile)
            //Element
            const Fetch = await Axios.post("https://cdn.otoseyhan.com/media/upload/", Form)
            //Element
            if (Fetch.data) {
                //Element
                sessionStorage.setItem("Image_0", Fetch.data.filename)
            }
        } catch (error) {
            //Element
            console.log(error)
        }
    }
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
                    React.createElement("div", { className: "float-start w-auto p-0 m-0 p43687", ref: SVGRef },
                        //Element
                        React.createElement(HR92X8, {})
                    ),
                    //Element
                    React.createElement("div", { className: "float-start w-auto p-0 m-0 d-none klf458", ref: ImageRef },
                        //Element
                        React.createElement("img", { id: "Web_Photo", alt: "Fotoğraf", title: "Fotoğraf", src: null, width: "200", height: "auto", ref: ButtonRef })
                    ),
                    //Element
                    React.createElement("label", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 position-absolute rounded-circle f5f48j", htmlFor: "Web_Upload" },
                        //Element
                        React.createElement(VH725Q, {}),
                        //Element
                        React.createElement("input", { id: "Web_Upload", name: "Web_Upload", className: "d-none", type: "file", accept: ".png, .jpg, .jpeg", ref: FileInputRef, onChange: FileUpload })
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
export default Upload;