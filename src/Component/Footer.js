//Install
import React, { Component } from "react";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Menu from "./Footer/Menu";
//Install
import Copyright from "./Footer/Copyright";

//Element
class Footer extends Component {
    //Element
    render() {
        //Element
        const Content = React.createElement("div", { className: "float-start w-100 p-0 m-0 m5m20o" },
            //Element
            React.createElement("div", { className: "float-start w-100 p-0 m-0 f2r6x3" },
                //Element
                React.createElement(Container, {},
                    //Element
                    React.createElement(Row, {},
                        //Element
                        React.createElement(Col, { md: 6 },
                            //Element
                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 mb-1 qu237a" },
                                //Element
                                React.createElement(Copyright, { ID: "0", Title: "Telif Hakkı © 2026 OTO Seyhan – Tüm Hakları Saklıdır." })
                            )
                        ),
                        //Element
                        React.createElement(Col, { md: 6 },
                            //Element
                            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-4 mb-1 qu237a" },
                                //Element
                                React.createElement(Menu, { ID: "0", Title: "", Target: "/" })
                            )
                        )
                    )
                )
            )
        )
        //Element
        return (
            Content
        );
    }
}
//Element
export default Footer;