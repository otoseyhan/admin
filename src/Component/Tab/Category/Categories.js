//Install
import React, { useState, useEffect } from "react";
//Install
import { useParams } from "react-router-dom";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";
//Install
import { ReactComponent as GA814O } from "../../../Media/Icon/011.svg";

//Element
function List() {
    //Element
    const { ID } = useParams()
    //Element
    const [Data, SETData] = useState([])
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/category", {
                    //Element
                    params: {
                        //Element
                        ID: ID
                    }
                })
                //Element
                const DB = Fetch.data
                //Element
                SETData(DB)
            } catch (error) {
                //Element
                console.log(error)
            }
        }
        //Element
        GET()
    }, [])
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Tüm Kategoriler"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 sh874h" },
            //Element
            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 n2b78e" },
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 3 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "ID"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 3 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "Title"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 3 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "Slug"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 3 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                ""
                            )
                        )
                    )
                )
            ),
            //Element
            React.createElement("ol", { className: "float-start w-100 p-0 m-0 p4s8r8" },
                //Element
                Data?.map((Item) => {
                    //Element
                    let Target = "/category-edit/"
                    //Element
                    let URL = Target + Item.ID
                    //Element
                    return React.createElement("li", { key: Item.ID, className: "float-start w-100 p-0 m-0" },
                        //Element
                        React.createElement(Row, {},
                            //Element
                            React.createElement(Col, { md: 3 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("label", { className: "float-start w-auto p-0 m-0 text-truncate text-center" },
                                        //Element
                                        Item.ID
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 3 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("span", { className: "float-start w-100 p-0 m-0 text-truncate" },
                                        //Element
                                        Item.Title
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 3 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("span", { className: "float-start w-100 p-0 m-0 text-truncate" },
                                        //Element
                                        Item.Slug
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 3 },
                                //Element
                                React.createElement("div", { className: "d-flex w-100 justify-content-end align-items-center p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("a", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 text-truncate", href: URL },
                                        //Element
                                        React.createElement(GA814O, {})
                                    )
                                )
                            )
                        )
                    )
                })
            )
        )
    )
    //Element
    return (
        Content
    )
}
//Element
export default List;