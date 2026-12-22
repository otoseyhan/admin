//Install
import React, { useState, useEffect } from "react";
//Install
import { useParams } from "react-router-dom";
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

//Element
function Edit() {
    //Element
    const { ID } = useParams()
    //Element
    const [Data, SETData] = useState({ ID: "", Title: "", Content: "", Image: "", Time: "", Shelf: "", OEM: "", Brand: "", Model: "", Years: "", Identifier: "", Category: "", Piece: "", Status: "", Opportunity: "", Sales: "", Tag: "" })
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
    const Session = sessionStorage.removeItem("Image_0")
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/product/id", {
                //Element
                params: {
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
                Content: DB.Content,
                //Element
                Image: DB.Image,
                //Element
                Shelf: DB.Shelf,
                //Element
                OEM: DB.OEM,
                //Element
                Brand: DB.Brand,
                //Element
                Model: DB.Model,
                //Element
                Years: DB.Years,
                //Element
                Category: DB.Category,
                //Element
                Piece: DB.Piece,
                //Element
                Identifier: DB.Identifier,
                //Element
                Status: DB.Status,
                //Element
                Opportunity: DB.Opportunity,
                //Element
                Sales: DB.Sales,
                //Element
                Tag: DB.Tag

            })
        }
        //Element
        GET()
    }, [])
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
        if (!Data) return
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/model", {
                //Element
                params: {
                    //Element
                    ID: Data.Brand
                }
            })
            SETModel(Fetch.data)
        }
        //Element
        GET()
    }, [Data])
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
    useEffect(() => {
        //Element
        if (!Data) return
        //Element
        SETPiece([])
        //Element
        const GET = async () => {
            //Element
            const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/child", {
                //Element
                params: {
                    //Element
                    ID: Data.Category
                }
            })
            SETPiece(Fetch.data)
        }
        //Element
        GET()
    }, [Data])
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const Photo = sessionStorage.getItem("Image_0")
        //Element
        let Picture
        //Element
        const { ID, Title, Content, Image, Time, Shelf, OEM, Brand, Model, Years, Category, Piece, Status, Opportunity, Sales, Tag } = Data
        //Element
        if (Photo === null) {
            //Element
            Picture = Data.Image
        } else {
            //Element
            Picture = Photo
        }
        //Element
        try {
            //Element
            const Fetch = await Axios.put("https://otoseyhan.com/api/v1/resource/product/update", {
                //Element
                ID,
                //Element
                Title,
                //Element
                Content,
                //Element
                Image: Picture,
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
                sessionStorage.removeItem("Image_0")
                //Element
                window.location.reload()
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
        e.preventDefault()
        //Element
        const { ID } = Data
        //Element
        try {
            //Element
            const Fetch = await Axios.delete("https://otoseyhan.com/api/v1/resource/product/delete", {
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
        window.location.href = "/product-order"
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", value: Data.Identifier, type: "text", disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", value: Now, type: "text", onChange: (e) => SETData(prev => ({ ...prev, Time: e.target.value })), disabled: true })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Shelf, onChange: (e) => SETData(prev => ({ ...prev, Shelf: e.target.value })) })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Title, onChange: (e) => SETData(prev => ({ ...prev, Title: e.target.value })) })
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
                            React.createElement(Editor, { className: "float-start w-100 mt-2 editor", value: Data.Content ?? "", onChange: (value) => SETData(prev => ({ ...prev, Content: value })), style: { minHeight: '250px' } })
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.OEM, onChange: (e) => SETData(prev => ({ ...prev, OEM: e.target.value })) })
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Brand, onChange: e => { SETSelectBrand(e.target.value); SETData(prev => ({ ...prev, Brand: e.target.value })) } },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Model, onChange: e => { SETSelectModel(e.target.value); SETData(prev => ({ ...prev, Model: e.target.value })) } },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Year, onChange: (e) => SETData(prev => ({ ...prev, Years: e.target.value })) },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Category, onChange: e => { SETSelectCategory(e.target.value); SETData(prev => ({ ...prev, Category: e.target.value })) } },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Piece, onChange: e => { SETSelectPiece(e.target.value); SETData(prev => ({ ...prev, Piece: e.target.value })) } },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Status, onChange: (e) => SETData(prev => ({ ...prev, Status: e.target.value })) },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Opportunity, onChange: (e) => SETData(prev => ({ ...prev, Opportunity: e.target.value })) },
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
                            React.createElement("select", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 position-relative f972xq", value: Data.Sales, onChange: (e) => SETData(prev => ({ ...prev, Sales: e.target.value })) },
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
                            React.createElement("input", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 mt-2 x174vk", type: "text", value: Data.Tag, onChange: (e) => SETData(prev => ({ ...prev, Tag: e.target.value })) })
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
    )
    //Element
    return (
        Content
    )
}
//Element
export default Edit;