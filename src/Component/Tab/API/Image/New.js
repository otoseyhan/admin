//Install
import React, { useState, useEffect } from "react";
//Install
import Axios from "axios";
//Install
import { Container, Row, Col } from "react-bootstrap";

//Element
function New(props) {
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "OTO Çıkma Resim"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 ix0q18" },
            //Element
            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 v2g96a" },
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Resim"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", value: props.Image || "", type: "text" })
                        )
                    ),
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