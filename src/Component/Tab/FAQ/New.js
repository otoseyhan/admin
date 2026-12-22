//Install
import React, { useState, useEffect } from "react";
//Install
import Axios from "axios";

//Element
function New() {
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ Title: "", Context: "" })
    //Element
    const Submit = async(e) => {
        //Element
        e.preventDefault()
        //Element
        const { Title, Context } = Data
        //Element
        try{
            //Element
            const Fetch = await Axios.post("https://otoseyhan.com/api/v1/resource/faq/add", {
                //Element
                Title,
                //Element
                Context
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                window.location.href = "/faq"
            }
        } catch(error){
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
                "Sıkça Sorulan Sorular"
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
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", placeholder: "0", type: "text", required: true, disabled: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "Soru"
                    ),
                    //Element
                    React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })), required: true })
                ),
                //Element
                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                    //Element
                    React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                        //Element
                        "Cevap"
                    ),
                    //Element
                    React.createElement("textarea", { className: "float-start w-100 p-0 ps-3 pe-3 pt-3 pb-3 m-0 mt-2 k1s43b", rows: "5", cols: "20", onChange: (e) => SETData(prev => ({ ...prev, Context: e.target.value })), required: true })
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