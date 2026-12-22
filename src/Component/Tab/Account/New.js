//Install
import React, { useState, useEffect } from "react";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";

//Element
function New() {
    //Element
    const [Loading, SETLoading] = useState(true)
    //Element
    const [Data, SETData] = useState({ ID: "", Name: "", Surname: "", Email: "", Phone: "" })
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", placeholder: "0", type: "text", required: true, disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", required: true, disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", required: true, disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", required: true, disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", required: true, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 c79t31" },
                            //Element
                            React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center z4256t", type: "submit", disabled: true },
                                //Element
                                "Gönder"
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
export default New;