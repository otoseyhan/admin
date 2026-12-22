//Install
import React, { useState, useEffect, useRef, } from "react";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Header from "../../../Header";
//Install
import Footer from "../../../Footer";
//Install
import Excel from "./Excel";
//Install
import New from "./New";
//Install
import Axios from "axios";
//Install
import * as XLSX from "xlsx";

//Element
function Default() {
    //Element
    useEffect(() => {
        //Element
        document.title = "API - OTO Seyhan"
    }, [])
    //Element
    const [FileName, SETFileName] = useState("")
    //Element
    const [File, SETFile] = useState(null)
    //Element
    const [Error, SETError] = useState("")
    //Element
    const ErrorRef = React.useRef(null)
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
    let R991JQ = E34245.getHours()
    //Element
    let A4621K = E34245.getMinutes()
    //Element
    let B348QM = ":"
    //Element
    let P10047 = " "
    //Element
    let D767O5 = E89J9A + P10047 + L0047O + P10047 + H8E93O + P10047 + R991JQ + B348QM + A4621K
    //Element
    const Upload = async (File) => {
        //Element
        if (!File) return
        //Element
        const Reader = new FileReader()
        //Element
        Reader.onload = async (e) => {
            //Element
            const Data = new Uint8Array(e.target.result)
            //Element
            const Workbook = XLSX.read(Data, {
                //Element
                type: "array"
            })
            //Element
            const SheetName = Workbook.SheetNames[0]
            //Element
            const Sheet = Workbook.Sheets[SheetName]
            //Element
            const JSON = XLSX.utils.sheet_to_json(Sheet, {
                //Element
                defval: ""
            })
            //Element
            for (const Item of JSON) {
                //Element
                try {
                    //Element
                    const Category = Item["Kategori"]
                    //Element
                    const Sub = Item["Alt Kategori"]
                    //Element
                    const Brand = Item["Marka"]
                    //Element
                    const Model = Item["Model"]
                    //Element
                    let HTML = `<h2 style="font-size:16px;font-weight:bold;">OEM: ${Item["OEM"]}</h2>`
                    //Element
                    HTML += `<div class="description">`
                    //Element
                    if (Item["Açıklama"]) {
                        HTML += `<p style="margin: 0 0 4px 0"><span style="font-size:12px">${Item["Açıklama"]}</span></p>`
                    }
                    //Element
                    HTML += `<p style="font-size:20px;"><span style="font-size:12px;margin: -4px 0 0 0"><span style="background-color:#ffff00;padding: 6px 6px;">Ürünlerimiz Adınıza Faturalı Olarak Gönderilmektedir. Satın Almış Olduğunuz Ürün Haricinde Ürün Gönderilmez. Yanlış yada İstemediğiniz Ürün Geldiğinde İade Edebilirsiniz.</span></span></p>`
                    //Element
                    HTML += `<p style="font-size:12px">Oto Çıkma Parçalarımız Orjinal Araç Sökümüdür. Tüm İllere Kargo Sevkiyatımız Vardır. Çıkma Parçada Doğru ve Güvenilir Adres Oto Seyhan. Daha Detaylı Bilgi Almak İçin Bizi Arayınız.</p>`
                    //Element
                    HTML += `<span style="font-size:12px">RAF NO: ${Item["RAF Numarası"]}</span><p style="font-size: 15px">GÜNCEL FİYAT BİLGİSİ İÇİN LÜTFEN BİZİMLE İLETİŞİME GEÇİNİZ.</p></div>`
                    //Element
                    let ID = ""
                    //Element
                    let Sub_ID = ""
                    //Element
                    let Brand_ID = ""
                    //Element
                    let Model_ID = ""
                    //Element
                    if (Category) {
                        //Element
                        const Response = await Axios.get(`https://otoseyhan.com/api/v1/resource/category/slug?Slug=${Category}`)
                        //Element
                        ID = Response.data[0]?.ID
                    }
                    //Element
                    if (Sub) {
                        //Element
                        const Response = await Axios.get(`https://otoseyhan.com/api/v1/resource/child/slug?Slug=${Sub}`)
                        //Element
                        Sub_ID = Response.data[0]?.ID
                    }
                    //Element
                    if (Brand) {
                        //Element
                        const Response = await Axios.get(`https://otoseyhan.com/api/v1/resource/brand/slug?Slug=${Brand}`)
                        //Element
                        Brand_ID = Response.data[0]?.ID
                    }
                    //Element
                    if (Model) {
                        //Element
                        const Response = await Axios.get(`https://otoseyhan.com/api/v1/resource/model/slug?Slug=${Model}`)
                        //Element
                        Model_ID = Response.data[0]?.ID
                    }
                    //Element
                    const Fetch = await Axios.post("https://otoseyhan.com/api/v1/resource/product/add", {
                        //Element
                        Title: Item["Başlık"],
                        //Element
                        Content: HTML,
                        //Element
                        Image: "",
                        //Element
                        Time: "",
                        //Element
                        Shelf: Item["RAF Numarası"],
                        //Element
                        OEM: Item["OEM"],
                        //Element
                        Brand: Brand_ID,
                        //Element
                        Model: Model_ID,
                        //Element
                        Years: `${Item["Start"]} - ${Item["End"]}`,
                        //Element
                        Category: ID,
                        //Element
                        Piece: Sub_ID,
                        //Element
                        Identifier: Item["ID"],
                        //Element
                        Status: Item["Parça Durumu"] || "2",
                        //Element
                        Opportunity: Item["Fırsat Ürün"] || "2",
                        //Element
                        Sales: Item["Ürün Durumu"] || "1",
                        //Element
                        Tag: Item["Etiket"] || "OTO Seyhan"
                    })
                    //Element
                    if (ErrorRef.current) {
                        //Element
                        //ErrorRef.current.value += `\n✓ ${Item["Başlık"]}: Eklendi.`
                    }
                } catch (error) {
                    //Element
                    try {
                        //Element
                        const Check = await Axios.get(`https://otoseyhan.com/api/v1/resource/product/id?Identifier=${Item["ID"]}`)
                        //Element
                        if (Check.data && Check.data.length > 0) {
                            //Element
                            //ErrorRef.current.value += `\n✓ ${Item["Başlık"]}: Eklendi.`
                        } else {
                            //Element
                            if (ErrorRef.current) {
                                //Element
                                ErrorRef.current.value += `\n✗ ${Item["ID"]} : Eklenmedi.`
                                //Element
                                console.log(error)
                            }
                        }
                    } catch (error) {
                        //Element
                        if (ErrorRef.current) {
                            //Element
                            ErrorRef.current.value += `\n✗ ${Item["ID"]} : Eklenmedi.`
                            //Element
                            console.log(error)
                        }
                    }
                }
            }
            //Element
            //window.location.reload()
            //Element
            alert("Tamamlandı")
        }
        //Element
        Reader.readAsArrayBuffer(File)
    }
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
                    React.createElement(Col, { md: 4 },
                        //Element
                        React.createElement(Excel, { onFileSelect: SETFile })
                    ),
                    //Element
                    React.createElement(Col, { md: 8 },
                        //Element
                        React.createElement(New, { onSubmit: () => Upload(File), FileName: File ? File.name : "", ErrorRef: ErrorRef })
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