//Install
import React, { useState, useEffect, useRef } from "react";
//Install
import { Row, Col } from "react-bootstrap";
//Install
import Axios from "axios";
//Install
import { ReactComponent as A168TV } from "../../../Media/Icon/011.svg";
//Install
import { ReactComponent as A168TT } from "../../../Media/Icon/018.svg";

//Element
function List() {
    //Element
    const [Data, SETData] = useState([])
    //Element
    const [Page, SETPage] = useState(1)
    //Element
    const [TotalPages, SETTotalPages] = useState(1)
    //Element
    const [Limit] = useState(10)
    //Element
    const DebounceTimer = useRef(null)
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/product/error", {
                    //Element
                    params: {
                        //Element
                        page: Page,
                        //Element
                        limit: Limit
                    }
                })
                //Element
                const DB = Fetch.data
                //Element
                SETData(DB.data)
                //Element
                SETTotalPages(DB.pagination.Totalpages)
            } catch (error) {
                //Element
                console.log(error)
            }
        }
        //Element
        GET()
    }, [Page])
    //Element
    const Search = (e) => {
        //Element
        clearTimeout(DebounceTimer.current)
        //Element
        const Value = e.target.value.trim()
        //Element
        DebounceTimer.current = setTimeout(async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/product/error", {
                    //Element
                    params: Value
                        //Element
                        ? { search: Value, page: 1, limit: Limit }
                        //Element
                        : { page: 1, limit: Limit }
                })
                //Element
                const DB = Fetch.data
                //Element
                SETData(DB.data)
                //Element
                SETTotalPages(DB.pagination.Totalpages)
                //Element
                SETPage(1)
            } catch (error) {
                //Element
                console.log(error)
            }
        }, 400)
    }
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "Hatalı Ürünler"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("div", { className: "float-start w-100 p-0 m-0 position-relative n0745u" },
                //Element
                React.createElement("input", { id: "Product_Search", name: "Product_Search", className: "float-start w-100 p-0 ps-3 pe-3 m-0 Input", type: "text", placeholder: "Parça-oem kodu, ürün, katagori ya da marka arayın", onChange: Search }),
                //Element
                React.createElement("button", { id: "Product_Btn", name: "Product_Btn", className: "float-start p-0 m-0 bg-transparent border-0 position-absolute end-0 top-0 Button", type: "button" },
                    //Element
                    React.createElement(A168TT, {})
                )
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 sh874h" },
            //Element
            React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 n2b78e" },
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 1 },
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
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "OEM"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 5 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "Ürün"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 d9287e" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 po732b" },
                                //Element
                                "RAF NO"
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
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
            React.createElement("ol", { className: "float-start w-100 p-0 m-0 mb-3 p4s8r8" },
                //Element
                Data?.map((Item) => {
                    //Element
                    let Target = "/product-edit/"
                    //Element
                    let URL = Target + Item.ID
                    //Element
                    return React.createElement("li", { key: Item.ID, className: "float-start w-100 p-0 m-0" },
                        //Element
                        React.createElement(Row, {},
                            //Element
                            React.createElement(Col, { md: 1 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("label", { className: "float-start w-100 p-0 m-0 text-truncate text-center" },
                                        //Element
                                        Item.Identifier
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 2 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("span", { className: "float-start w-100 p-0 m-0 text-truncate" },
                                        //Element
                                        Item.OEM
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 5 },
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
                            React.createElement(Col, { md: 2 },
                                //Element
                                React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("span", { className: "float-start w-100 p-0 m-0 text-truncate" },
                                        //Element
                                        Item.Shelf
                                    )
                                )
                            ),
                            //Element
                            React.createElement(Col, { md: 2 },
                                //Element
                                React.createElement("div", { className: "d-flex w-100 justify-content-end align-items-center p-0 m-0 mt-3 jl002z" },
                                    //Element
                                    React.createElement("a", { className: "d-flex w-100 justify-content-center align-items-center p-0 m-0 text-truncate", href: URL },
                                        //Element
                                        React.createElement(A168TV, {})
                                    )
                                )
                            )
                        )
                    )
                })
            ),
            //Element
            React.createElement("div", { className: "d-flex w-100 justify-content-between align-items-center p-0 m-0 t43t92" },
                //Element
                React.createElement("button", { className: "float-start w-auto m-0 mt-3 Button", onClick: () => Page > 1 && SETPage(p => p - 1), disabled: Page === 1 },
                    //Element
                    "Önceki"
                ),
                //Element
                React.createElement("label", { className: "float-start w-auto p-0 m-0 mt-3 Label" },
                    //Element
                    Page + " / " + TotalPages
                ),
                //Element
                React.createElement("button", { className: "float-start w-auto m-0 mt-3 Button", onClick: () => Page < TotalPages && SETPage(p => p + 1), disabled: Page === TotalPages },
                    //Element
                    "Sonraki"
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
export default List;