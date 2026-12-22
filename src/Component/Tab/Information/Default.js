//Install
import React, { useState, useEffect } from "react";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";
//Install
import Header from "../../Header";
//Install
import Footer from "../../Footer";

//Element
function Default() {
    //Element
    useEffect(() => {
        //Element
        document.title = "İletişim Bilgileri - OTO Seyhan"
    }, [])
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ Business: "", Location: "", Branch: "", Telephone: "", WhatsApp: "", Email: "" })
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/information", {
                    //Element
                    params: {
                        //Element
                        ID: "1"
                    }
                })
                //Element
                const DB = Fetch.data[0]
                //Element
                SETData({
                    //Element
                    ID: DB.ID,
                    //Element
                    Business: DB.Business,
                    //Element
                    Location: DB.Location,
                    //Element
                    Branch: DB.Branch,
                    //Element
                    Telephone: DB.Telephone,
                    //Element
                    WhatsApp: DB.WhatsApp,
                    //Element
                    Email: DB.Email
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
        const { ID, Business, Location, Branch, Telephone, WhatsApp, Email } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.put("https://otoseyhan.com/api/v1/resource/information/update", {
                //Element
                ID,
                //Element
                Business, 
                //Element
                Location,
                //Element
                Branch, 
                //Element
                Telephone, 
                //Element
                WhatsApp, 
                //Element
                Email
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                window.location.href = "/setting"
            }
        } catch (error) {
            //Element
            console.log(error)
        }
    }
    //Element
    let YS014L = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
    //Element
    let E34245 = new Date()
    //Element
    let E89J9A = E34245.getDate()
    //Element
    let L0047O = YS014L[E34245.getMonth()]
    //Element
    let H8E93O = E34245.getFullYear()
    //Element
    let P10047 = " "
    //Element
    let D767O5 = E89J9A + P10047 + L0047O + P10047 + H8E93O + P10047
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 p-0 m-0 v9339k" },
        //Element
        React.createElement(Header, { ID: "0", Title: "Merhaba", Status: D767O5 }),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 ga8x38" },
            //Element
            React.createElement(Container, {},
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
                            //Element
                            React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
                                //Element
                                React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                                    //Element
                                    "Şirket Bilgileri"
                                )
                            ),
                            //Element
                            React.createElement("div", { className: "float-start w-100 p-0 m-0 ix0q18" },
                                //Element
                                React.createElement("form", { className: "float-start w-100 p-0 m-0 mt-3 v2g96a", onSubmit: Submit },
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
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.ID, required: true, disabled: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 12 },
                                            //Element
                                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                                                //Element
                                                React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                                    //Element
                                                    "Merkez"
                                                ),
                                                //Element
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Business, onChange: (e) => SETData(prev => ({ ...prev, Business: e.target.value })), required: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 6 },
                                            //Element
                                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                                                //Element
                                                React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                                    //Element
                                                    "Telefon"
                                                ),
                                                //Element
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Telephone, onChange: (e) => SETData(prev => ({ ...prev, Telephone: e.target.value })), required: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 6 },
                                            //Element
                                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                                                //Element
                                                React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                                    //Element
                                                    "E-mail"
                                                ),
                                                //Element
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "email", value: Data.Email, onChange: (e) => SETData(prev => ({ ...prev, Email: e.target.value })), required: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 6 },
                                            //Element
                                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                                                //Element
                                                React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                                    //Element
                                                    "Şube"
                                                ),
                                                //Element
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Location, onChange: (e) => SETData(prev => ({ ...prev, Location: e.target.value })), required: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 6 },
                                            //Element
                                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                                                //Element
                                                React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                                    //Element
                                                    "Telefon"
                                                ),
                                                //Element
                                                React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Branch, onChange: (e) => SETData(prev => ({ ...prev, Branch: e.target.value })), required: true })
                                            )
                                        ),
                                        //Element
                                        React.createElement(Col, { md: 12 },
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
                            )
                        )
                    )
                )
            )
        ),
        //Element
        React.createElement(Footer, {})
    )
    //Element
    return (
        Content
    )
}
//Element
export default Default;