//Install
import React, { useState, useEffect } from "react";
//Install
import { useParams } from "react-router-dom";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";
//Install
import Editor from "react-quill-new";
//Install
import "react-quill-new/dist/quill.snow.css";

//Element
function Edit() {
    //Element
    const { ID } = useParams()
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ ID: "", Title: "", Description: "", Image: "", Context: "", Category: "", Time: "" })
    //Element
    let Source, Photo
    //Element
    Source = "https://cdn.otoseyhan.com/media/image/"
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/blog/list/id", {
                    //Element
                    params: {
                        //Element
                        ID: ID
                    }
                })
                //Element
                const DB = Fetch.data[0]
                //Element
                SETData({
                    //Element
                    ID: DB.ID,
                    //Element
                    Title: DB.Title,
                    //Element
                    Description: DB.Description,
                    //Element
                    Image: DB.Image,
                    //Element
                    Context: DB.Context,
                    //Element
                    Category: DB.Category,
                    //Element
                    Time: DB.Time
                })
                //Element
                if (DB.Image != null) {
                    //Element
                    Photo = Source + DB.Image
                }
                //Element
                document.getElementById("Web_Photo").src = Photo
            } catch (error) {
                //Element
                console.log(error)
            }
        }
        //Element
        GET()
    }, [])
    //Element
    useEffect(() => {
        //Element
        if (!Data) return
        //Element
        const SVG = document.getElementsByClassName("p43687")[0]
        //Element
        const Icon = document.getElementsByClassName("klf458")[0]
        //Element
        SVG.style.display = "none"
        //Element
        Icon.classList.remove("d-none")
    }, [Data])
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const Storage = sessionStorage.getItem("Image_0")
        //Element
        if (Storage != null) {
            //Element
            Data.Image = Storage
        }
        //Element
        const { ID, Title, Description, Image, Context, Category, Time } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.put("https://otoseyhan.com/api/v1/resource/blog/update", {
                //Element
                ID,
                //Element
                Title,
                //Element
                Description,
                //Element
                Image,
                //Element
                Context,
                //Element
                Category,
                //Element
                Time
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                sessionStorage.removeItem("Image_0")
                //Element
                window.location.href = "/blog-order"
            }
        } catch (error) {
            //Element
            console.log(error)
        }
    }
    //Element
    const Remove = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const { ID } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.delete("https://otoseyhan.com/api/v1/resource/blog/delete", {
                //Element
                data: {
                    //Element
                    ID
                }
            })
            //Element
            sessionStorage.removeItem("Image_0")
        } catch (error) {
            //Element
            console.log(error)
        }
        //Element
        window.location.href = "/blog-order"
    }
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Blog"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 ix0q18" },
            //Element
            React.createElement("form", { className: "float-start w-100 p-0 m-0 mt-3 v2g96a", onSubmit: Submit },
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "ID"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.ID, onChange: (e) => SETData(prev => ({ ...prev, ID: e.target.value })), required: true, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Tarih"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Time, onChange: (e) => SETData(prev => ({ ...prev, Time: e.target.value })), required: true, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Yazar"
                            ),
                            //Element
                            React.createElement("input", { id: "Web_UL698H", name: "Web_UL698H", className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: "Admin", type: "text", required: true, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Blog Başlığı"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Title, onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Özet Bilgi"
                            ),
                            //Element
                            React.createElement("textarea", { className: "float-start w-100 p-0 ps-3 pe-3 pt-3 pb-3 m-0 mt-2 a49170", rows: "5", cols: "20", value: Data.Description, onChange: (e) => SETData(prev => ({ ...prev, Description: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Açıklama"
                            ),
                            //Element
                            React.createElement(Editor, { className: "float-start w-100 mt-2 editor", value: Data.Context ?? "", onChange: (value) => SETData(prev => ({ ...prev, Context: value })), style: { minHeight: '250px' } })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Kategori"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq" },
                                //Element
                                React.createElement("option", { value: "0" },
                                    //Element
                                    "Blog"
                                )
                            )
                        )
                    ),
                    //Element
                    React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                        //Element
                        React.createElement(Row, {},
                            //Element
                            React.createElement(Col, { md: 6 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 t7095e" },
                                    //Element
                                    React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center y5m320", type: "button", onClick: Remove },
                                        //Element
                                        "Sil"
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 6 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 t7095e" },
                                    //Element
                                    React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center z4256t", type: "submit" },
                                        //Element
                                        "Güncelle"
                                    )
                                )
                            )
                        )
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
export default Edit;