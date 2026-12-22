//Install
import React, { useState, useEffect } from "react";
//Install
import Axios from "axios";
//Install
import { Container, Row, Col } from "react-bootstrap";

//Element
function New({ onSubmit, FileName, ErrorRef }) {
    //Element
    const [Brand, SETBrand] = useState([])
    //Element
    const [SelectBrand, SETSelectBrand] = useState([])
    //Element
    const [SelectedBrand, SETSelectedBrand] = useState([])
    //Element
    const [Model, SETModel] = useState([])
    //Element
    const [SelectModel, SETSelectModel] = useState([])
    //Element
    const [SelectedModel, SETSelectedModel] = useState([])
    //Element
    const [Category, SETCategory] = useState([])
    //Element
    const [SelectCategory, SETSelectCategory] = useState([])
    //Element
    const [SelectedCategory, SETSelectedCategory] = useState([])
    //Element
    const [Piece, SETPiece] = useState([])
    //Element
    const [SelectPiece, SETSelectPiece] = useState([])
    //Element
    const [SelectedPiece, SETSelectedPiece] = useState([])
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/brand/")
            //Element
            const DB = Fetch.data
            //Element
            SETBrand(DB)
        }
        //Element
        GET()
    }, [])
    //Element
    useEffect(() => {
        //Element
        if (SelectBrand !== "") {
            //Element
            SETModel([])
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/model/", {
                    //Element
                    params: {
                        //Element
                        ID: SelectBrand
                    }
                })
                //Element
                SETModel(Fetch.data)
            }
            //Element
            GET()
        }
    }, [SelectBrand])
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/category/")
            //Element
            const DB = Fetch.data
            //Element
            SETCategory(DB)
        }
        //Element
        GET()
    }, [])
    //Element
    useEffect(() => {
        //Element
        if (SelectCategory !== "") {
            //Element
            SETPiece([])
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/child/", {
                    //Element
                    params: {
                        //Element
                        ID: SelectCategory
                    }
                })
                SETPiece(Fetch.data)
            }
            //Element
            GET()
        }
    }, [SelectCategory])
    //Element
    const Content = React.createElement("div", { className: "float-start w-100 position-relative d93oi9" },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 pb-3 m-0 c971b1" },
            //Element
            React.createElement("h1", { className: "float-start w-100 p-0 m-0 uh0823" },
                //Element
                "OTO Seyhan Ekleme"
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
                                "Dosya Adı"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: FileName, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Marka"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectBrand(e.target.value); SETSelectedBrand(e.target.options[e.target.selectedIndex].dataset.slug); } },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Marka Seçin"
                                ),
                                //Element
                                Brand?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID, "data-slug": Item.Slug },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Marka Slug"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: SelectedBrand, type: "text" })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Model"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectModel(e.target.value); SETSelectedModel(e.target.options[e.target.selectedIndex].dataset.slug); }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Model Seçin"
                                ),
                                //Element
                                Model?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID, "data-slug": Item.Slug },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Model Slug"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: SelectedModel, type: "text" })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Kategori"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectCategory(e.target.value); SETSelectedCategory(e.target.options[e.target.selectedIndex].dataset.slug); }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Kategori Seçin"
                                ),
                                //Element
                                Category?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID, "data-slug": Item.Slug },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Kategori Slug"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: SelectedCategory, type: "text" })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Parça"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectPiece(e.target.value); SETSelectedPiece(e.target.options[e.target.selectedIndex].dataset.slug); }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Parça Seçin"
                                ),
                                //Element
                                Piece?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID, "data-slug": Item.Slug },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 6 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Parça Slug"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: SelectedPiece, type: "text" })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Hatalar"
                            ),
                            //Element
                            React.createElement("textarea", { className: "float-start w-100 p-3 m-0 mt-2 i02k4n", rows: "4", cols: "50", ref: ErrorRef, defaultValue: "" })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("button", { className: "float-start w-100 p-0 m-0 text-center z4256t", type: "button", onClick: onSubmit },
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