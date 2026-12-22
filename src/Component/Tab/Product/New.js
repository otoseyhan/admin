//Install
import React, { useState, useEffect } from "react";
//Install
import Axios from "axios";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Multiple from "./Multiple";
//Install
import Editor from "react-quill-new";
//Install
import "react-quill-new/dist/quill.snow.css";
//Install
import { ReactComponent as Icon } from "../../../Media/Icon/015.svg";
//Install
import { ReactComponent as Close } from "../../../Media/Icon/016.svg";

//Element
function New() {
    //Element
    const [Data, SETData] = useState({ Title: "", Content: "", Time: "", Shelf: "", OEM: "", Brand: "", Model: "", Years: "", Category: "", Piece: "", Status: "", Opportunity: "", Sales: "", Tag: "" })
    //Element
    const [Brand, SETBrand] = useState([])
    //Element
    const [SelectBrand, SETSelectBrand] = useState([])
    //Element
    const [Model, SETModel] = useState([])
    //Element
    const [SelectModel, SETSelectModel] = useState([])
    //Element
    const [Category, SETCategory] = useState([])
    //Element
    const [SelectCategory, SETSelectCategory] = useState([])
    //Element
    const [Piece, SETPiece] = useState([])
    //Element
    const [SelectPiece, SETSelectPiece] = useState([])
    //Element
    let Day = new Date()
    //Element
    let Now = Day.toLocaleDateString("tr-TR")
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/brand")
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
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/model", {
                    //Element
                    params: {
                        //Element
                        ID: SelectBrand
                    }
                })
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
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/category")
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
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/child", {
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
    const Submit = async(e) => {
        //Element
        e.preventDefault()
        //Element
        const Image = sessionStorage.getItem("Image_0")
        //Element
        const { Title, Content, Time, Shelf, OEM, Brand, Model, Years, Category, Piece, Status, Opportunity, Sales, Tag } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.post("https://otoseyhan.com/api/v1/resource/product/add", {
                //Element
                Title, 
                //Element
                Content,
                //Element
                Image,
                //Element
                Time,
                //Element
                Shelf, 
                //Element
                OEM, 
                //Element
                Brand, 
                //Element
                Model, 
                //Element
                Years, 
                //Element
                Category, 
                //Element
                Piece, 
                //Element
                Status, 
                //Element
                Opportunity, 
                //Element
                Sales, 
                //Element
                Tag
            })
            //Element
            if (Fetch.status === 200) {
                //Element
                window.location.href = "/product"
            }
        } catch (error) {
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
                "Yeni Ürün Ekle"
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", defaultValue: "0", type: "text", required: true, disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", value: Now, type: "text", onChange: (e) => SETData(prev => ({ ...prev, Time: e.target.value })), required: true, disabled: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "RAF Numarası"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Shelf: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Ürün Başlığı"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })), required: true })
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
                            React.createElement(Editor, { className: "float-start w-100 mt-2 editor", onChange: (value) => SETData(prev => ({ ...prev, Content: value })), style: { minHeight: '250px' } })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "OEM Numarası"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, OEM: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Marka"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectBrand(e.target.value); SETData(prev => ({ ...prev, Brand: e.target.value })) }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Marka Seçin"
                                ),
                                //Element
                                Brand?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Model"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectModel(e.target.value); SETData(prev => ({ ...prev, Model: e.target.value })) }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Model Seçin"
                                ),
                                //Element
                                Model?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Yıl"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: (e) => SETData(prev => ({ ...prev, Years: e.target.value })), required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Yıl"
                                ),
                                //Element
                                Array.from(
                                    //Element
                                    { length: new Date().getFullYear() - 1940 + 1 },
                                    //Element
                                    (_, Index) => new Date().getFullYear() - Index
                                    //Element
                                ).map((Year) =>
                                    //Element
                                    React.createElement("option", { value: Year, key: Year },
                                        //Element
                                        Year
                                    )
                                )
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Kategori"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectCategory(e.target.value); SETData(prev => ({ ...prev, Category: e.target.value })) }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Kategori Seçin"
                                ),
                                //Element
                                Category?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Parça"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: e => { SETSelectPiece(e.target.value); SETData(prev => ({ ...prev, Piece: e.target.value })) }, required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Parça Seçin"
                                ),
                                //Element
                                Piece?.map((Item, Index) => {
                                    //Element
                                    return React.createElement("option", { key: Index, value: Item.ID },
                                        //Element
                                        Item.Title
                                    )
                                })
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Parça Durumu"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: (e) => SETData(prev => ({ ...prev, Status: e.target.value })), required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Seçim Yapın"
                                ),
                                //Element
                                React.createElement("option", { value: "1" },
                                    //Element
                                    "Sıfır"
                                ),
                                //Element
                                React.createElement("option", { value: "2" },
                                    //Element
                                    "İkinci El"
                                )
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Fırsat Ürün"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "", onChange: (e) => SETData(prev => ({ ...prev, Opportunity: e.target.value })), required: true },
                                //Element
                                React.createElement("option", { value: "", disabled: true },
                                    //Element
                                    "Seçim Yapın"
                                ),
                                //Element
                                React.createElement("option", { value: "1" },
                                    //Element
                                    "Evet"
                                ),
                                //Element
                                React.createElement("option", { value: "2" },
                                    //Element
                                    "Hayır"
                                )
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Ürün Durumu"
                            ),
                            //Element
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", defaultValue: "1", onChange: (e) => SETData(prev => ({ ...prev, Sales: e.target.value })), required: true },
                                //Element
                                React.createElement("option", { value: "1" },
                                    //Element
                                    "Aktif"
                                ),
                                //Element
                                React.createElement("option", { value: "2" },
                                    //Element
                                    "Pasif"
                                )
                            )
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
                            //Element
                            React.createElement("span", { className: "float-start w-100 p-0 m-0 y944m5" },
                                //Element
                                "Etiket"
                            ),
                            //Element
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", onChange: (e) => SETData(prev => ({ ...prev, Tag: e.target.value })), required: true })
                        )
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement(Multiple, {})
                    ),
                    //Element
                    React.createElement(Col, { md: 12 },
                        //Element
                        React.createElement("div", { className: "float-start w-100 p-0 m-0 mt-3 c79t31" },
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
    //Element
    return (
        Content
    )
}
//Element
export default New;