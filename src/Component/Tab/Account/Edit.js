//Install
import React, { useState, useEffect } from "react";
//Install
import { useParams } from "react-router-dom";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";

//Element
function Edit() {
    //Element
    const { ID } = useParams()
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ ID: "", Name: "", Surname: "", Email: "", Phone: "" })
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/user/id", {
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
                    Name: DB.Name,
                    //Element
                    Surname: DB.Surname,
                    //Element
                    Email: DB.Email,
                    //Element
                    Phone: DB.Phone
                })
            } catch (error) {
                //Element
                console.log(error)
            }
        }
        //Element
        GET()
    }, [])
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const { ID, Name, Surname, Email, Phone } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.put("https://otoseyhan.com/api/v1/resource/user/update", {
                //Element
                ID,
                //Element
                Name,
                //Element
                Surname,
                //Element
                Email,
                //Element
                Phone
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                window.location.href = "/account"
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
            const Fetch = await Axios.delete("https://otoseyhan.com/api/v1/resource/user/delete", {
                //Element
                data: {
                    //Element
                    ID
                }
            })
        } catch (error) {
            //Element
            console.log(error)
        }
        //Element
        window.location.href = "/account"
    }
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Kullanıcı Yönetim Konsolu"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 ix0q18" },
            //Element
            React.createElement("form", { className: "float-start w-100 p-0 m-0 mt-3 v2g96a" },
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "ID"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.ID, onChange: (e) => SETData(prev => ({ ...prev, ID: e.target.value })), required: true, disabled: true })
                        ),
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Ad"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Name, onChange: (e) => SETData(prev => ({ ...prev, Name: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Soyad"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Surname, onChange: (e) => SETData(prev => ({ ...prev, Surname: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "E-mail"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Email, onChange: (e) => SETData(prev => ({ ...prev, Email: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Telefon"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Phone, onChange: (e) => SETData(prev => ({ ...prev, Phone: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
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
                                        React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center z4256t", type: "button", onClick: Submit },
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
    )
    //Element
    return (
        Content
    )
}
//Element
export default Edit;