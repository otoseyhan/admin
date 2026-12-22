//Install
import React, { useEffect, useRef, useState } from "react";
//Install
import Axios from "axios";
//Install
import { ReactComponent as HR92X8 } from "../../../../Media/Icon/012.svg";
//Install
import { ReactComponent as VH725Q } from "../../../../Media/Icon/013.svg";

//Element
function Upload(props) {
    //Element
    const [Data, SETData] = useState("")
    //Element
    const [Icon, SETIcon] = useState(true)
    //Element
    const [Photo, SETPhoto] = useState(false)
    //Element
    const Uploads = async (e) => {
        //Element
        const Token = "f1285329-c8a3-4e39-aacb-6d828258402d"
        //Element
        const API = "https://otoseyhan.com/api/v1/resource/otocikma/product/imageUpload"
        //Element
        const Files = e.target.files
        //Element
        if (!Files || Files.length === 0) return
        //Element
        const Data = new FormData()
        //Element
        for (const File of Files) {
            //Element
            Data.append("files[]", File)
        }
        //Element
        try {
            //Element
            const Fetch = await fetch(API, {
                //Element
                method: "POST",
                //Element
                headers: {
                    //Element
                    token: Token,
                },
                //Element
                body: Data,
            })
            //Element
            if (!Fetch.ok) {
                //Element
                throw new Error(`HTTP hatası: ${Fetch.status}`)
            }
            //Element
            const Dataset = await Fetch.json()
            //Element
            if (!Dataset.isSuccess) {
                //Element
                console.error("Yükleme Başarılı Olmadı!:", Dataset.warnings)
                //Element
                return
            }
            //Element
            const Uploaded = Dataset.files.map((Image) => Image.file.split("/").pop())
            //Element
            props.SETImage(Uploaded[0])
            //Element
            SETData(Uploaded[0])
            //Element
            SETPhoto(true)
            //Element
            SETIcon(false)
            //Element
            return Dataset.files
        } catch (error) {
            //Element
            console.log(error)
        }
    }
    //Element
    const Context = "https://www.otocikma.com/imageUploads/5/view/" + Data
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 mb-3 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Resim"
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
                    React.createElement("div", { className: Icon ? "float-start w-auto p-0 m-0 p43687" : "float-start w-auto p-0 m-0 d-none p43687" },
                        //Element
                        React.createElement(HR92X8, {})
                    ),
                    //Element
                    React.createElement("div", { className: Photo ? "float-start w-auto p-0 m-0 klf458" : "float-start w-auto p-0 m-0 d-none klf458" },
                        //Element
                        React.createElement("img", { id: "Web_Photo", alt: "Fotoğraf", title: "Fotoğraf", src: Context, width: "200", height: "auto" })
                    ),
                    //Element
                    React.createElement("label", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 position-absolute rounded-circle f5f48j", htmlFor: "Web_Upload" },
                        //Element
                        React.createElement(VH725Q, {}),
                        //Element
                        React.createElement("input", { id: "Web_Upload", name: "Web_Upload", className: "d-none", type: "file", accept: ".png, .jpg, .jpeg", onChange: Uploads })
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