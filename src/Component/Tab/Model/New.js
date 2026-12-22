//Install
import React, { useState, useEffect } from "react";
//Install
import { useParams } from "react-router-dom";
//Install
import Axios from "axios";

//Element
function New() {
    //Element
    const { Brand } = useParams()
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ Title: "", Slug: "" })
    //Element
    const [ID] = useState(() =>
        //Element
        Math.floor(100 + Math.random() * 900)
    )
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const { Title, Slug } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.post("https://otoseyhan.com/api/v1/resource/model/add", {
                //Element
                ID,
                //Element
                Title,
                //Element
                Slug,
                //Element
                Brand
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                window.location.href = "/model/" + Brand
            }
        } catch (error) {
            //Element
            console.log(error)
        }
    }
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Yeni Model Ekle"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 ix0q18" },
            //Element
            React.createElement("form", { className: "float-start w-100 p-0 m-0 mt-3 v2g96a", onSubmit: Submit },
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "ID"
                    ),
                    //Element
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: ID, onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })), required: true, disabled: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "Model Adı"
                    ),
                    //Element
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })), required: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "Slug"
                    ),
                    //Element
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Slug: e.target.value })), required: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "Marka"
                    ),
                    //Element
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Brand ?? "", onChange: (e) => SETData(prev => ({ ...prev, Brand: e.target.value })), required: true, disabled: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                    //Element
                    React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center z4256t", type: "submit" },
                        //Element
                        "Gönder"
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
export default New;