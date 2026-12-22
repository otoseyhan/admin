//Install
import React, { useState, useEffect, useRef, } from "react";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Header from "../../../../Header";
//Install
import Footer from "../../../../Footer";
//Install
import Excel from "./Excel";
//Install
import New from "./New";
//Install
import Axios from "axios";
//Install
import * as XLSX from "xlsx";

//Element
const Token = "f1285329-c8a3-4e39-aacb-6d828258402d";
//Element
const Config = {
    //Element
    headers: {
        //Element
        token: Token
    },
    //Element
    timeout: 60000
}
//Element
const Normalize = (Text) =>
    Text
        ?.toString()
        .trim()
        .toLowerCase()
        .replace(/ç/g, "c")
        .replace(/ğ/g, "g")
        .replace(/ı/g, "i")
        .replace(/ö/g, "o")
        .replace(/ş/g, "s")
        .replace(/ü/g, "u")
        .replace(/\s+/g, "-")

//Element
function Default() {
    //Element
    useEffect(() => {
        //Element
        document.title = "API - OTO Seyhan"
    }, [])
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
    let D767O5 = E34245.getDate() + " " + YS014L[E34245.getMonth()] + " " + E34245.getFullYear() + " " + E34245.getHours() + ":" + E34245.getMinutes()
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
            const Workbook = XLSX.read(Data, { type: "array" })
            //Element
            const SheetName = Workbook.SheetNames[0]
            //Element
            const Sheet = Workbook.Sheets[SheetName]
            //Element
            const Rows = XLSX.utils.sheet_to_json(Sheet, { defval: "" })
            //Element
            for (const Item of Rows) {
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
                        //Element
                        HTML += `<p style="margin: 0 0 4px 0"><span style="font-size:12px">${Item["Açıklama"]}</span></p>`
                    }
                    //Element
                    HTML += `<p style="font-size:20px;"><span style="font-size:12px;margin: -4px 0 0 0"><span style="background-color:#ffff00;padding: 6px 6px;">Ürünlerimiz Adınıza Faturalı Olarak Gönderilmektedir. Satın Almış Olduğunuz Ürün Haricinde Ürün Gönderilmez. Yanlış yada İstemediğiniz Ürün Geldiğinde İade Edebilirsiniz.</span></span></p>`
                    //Element
                    HTML += `<p style="font-size:12px">Oto Çıkma Parçalarımız Orjinal Araç Sökümüdür. Tüm İllere Kargo Sevkiyatımız Vardır. Çıkma Parçada Doğru ve Güvenilir Adres Oto Seyhan. Daha Detaylı Bilgi Almak İçin Bizi Arayınız.</p>`
                    //Element
                    HTML += `<span style="font-size:12px">RAF NO: ${Item["RAF Numarası"]} / ${Item["ID"]}</span><p style="font-size: 15px">GÜNCEL FİYAT BİLGİSİ İÇİN LÜTFEN BİZİMLE İLETİŞİME GEÇİNİZ.</p></div>`
                    //Element
                    let ID = null
                    //Element
                    let Sub_ID = null
                    //Element
                    let Brand_ID = null
                    //Element
                    let Model_ID = null
                    //Element
                    if (Category) {
                        //Element
                        const Sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))
                        //Element
                        let Categories = []
                        //Element
                        let TryCount = 0
                        //Element
                        const MaxTry = 10
                        //Element
                        while (Categories.length === 0 && TryCount < MaxTry) {
                            //Element
                            TryCount++
                            //Element
                            try {
                                //Element
                                const Response = await Axios.get(
                                    //Element
                                    `https://otoseyhan.com/api/v1/resource/otocikma/getMainCategories`,
                                    //Element
                                    { ...Config, responseType: "text" }
                                )
                                //Element
                                const Raw = Response.data ? window.JSON.parse(Response.data) : []
                                //Element
                                Categories = Array.isArray(Raw)
                                    //Element
                                    ? Raw
                                    //Element
                                    : Raw?.data || Raw?.categories || []
                            } catch (E) {
                                //Element
                                console.warn(`Kategori Deneme ${TryCount} Başarısız:`, E.message)
                            }
                            //Element
                            if (Categories.length === 0) await Sleep(1000)
                        }
                        //Element
                        const ExcelSlug = Normalize(Category)
                        //Element
                        const Found = Categories.find(Item => {
                            //Element
                            return Normalize(Item.slug) === ExcelSlug || Normalize(Item.categoryName) === ExcelSlug
                        })
                        //Element
                        ID = Found?.id ?? null
                        //Element
                        if (!Found) console.warn("Kategori Bulunamadı:", ExcelSlug, "Mevcut:", Categories.map(x => x.slug))
                    }
                    //Element
                    if (Sub) {
                        //Element
                        const SubSlug = Normalize(Sub)
                        //Element
                        const CategorySlug = Normalize(Category)
                        //Element
                        const Sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))
                        //Element
                        let Data = []
                        //Element
                        let TryCount = 0
                        //Element
                        const MaxTry = 10
                        //Element
                        while (Data.length === 0 && TryCount < MaxTry) {
                            //Element
                            TryCount++
                            //Element
                            try {
                                //Element
                                const Response = await Axios.get(
                                    //Element
                                    `https://otoseyhan.com/api/v1/resource/otocikma/getSubCategories/${CategorySlug}`,
                                    //Element
                                    { ...Config, responseType: "text" }
                                )
                                //Element
                                const Raw = Response.data ? window.JSON.parse(Response.data) : []
                                //Element
                                Data = Array.isArray(Raw)
                                    //Element
                                    ? Raw
                                    //Element
                                    : Raw?.data || Raw?.subcategories || Raw?.categories || []
                            } catch (E) {
                                //Element
                                console.warn(`Sub Deneme ${TryCount} başarısız:`, E.message)
                            }
                            //Element
                            if (Data.length === 0) await Sleep(1000)
                        }
                        //Element
                        const Found = Data.find(Item => Normalize(Item.slug) === SubSlug)
                        //Element
                        if (Found) {
                            //Element
                            Sub_ID = Found.id
                        } else {
                            //Element
                            console.warn("Alt Kategori Bulunamadı:", SubSlug, "Mevcut:", Data.map(x => x.slug))
                        }
                    }
                    //Element
                    if (Brand) {
                        //Element
                        const Sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))
                        //Element
                        let Brands = []
                        //Element
                        let TryCount = 0
                        //Element
                        const MaxTry = 10
                        //Element
                        while (Brands.length === 0 && TryCount < MaxTry) {
                            //Element
                            TryCount++
                            //Element
                            const Response = await Axios.get(
                                //Element
                                `https://otoseyhan.com/api/v1/resource/otocikma/getBrands`,
                                //Element
                                { ...Config, responseType: "json" }
                            )
                            //Element
                            Brands = Array.isArray(Response.data)
                                //Element
                                ? Response.data
                                //Element
                                : Response.data?.data || Response.data?.brands || []
                            //Element
                            if (Brands.length === 0) await Sleep(1000)
                        }
                        //Element
                        const ExcelSlug = Normalize(Brand)
                        //Element
                        const Found = Brands.find(Item => Item?.slug && Normalize(Item.slug) === ExcelSlug)
                        //Element
                        Brand_ID = Found?.id ?? null
                    }
                    //Element
                    if (Model) {
                        //Element
                        const BrandSlug = Normalize(Brand)
                        //Element
                        const ModelSlug = Normalize(Model)
                        //Element
                        const Sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))
                        //Element
                        let Data = []
                        //Element
                        let TryCount = 0
                        //Element
                        const MaxTry = 10
                        //Element
                        while (Data.length === 0 && TryCount < MaxTry) {
                            //Element
                            TryCount++
                            //Element
                            try {
                                //Element
                                const Response = await Axios.get(
                                    //Element
                                    `https://otoseyhan.com/api/v1/resource/otocikma/getBrands/${BrandSlug}`,
                                    //Element
                                    { ...Config, responseType: "text" }
                                )
                                //Element
                                const Raw = Response.data ? window.JSON.parse(Response.data) : []
                                //Element
                                Data = Array.isArray(Raw)
                                    //Element
                                    ? Raw
                                    //Element
                                    : Raw?.data || Raw?.models || Raw?.categories || []
                            } catch (E) {
                                //Element
                                console.warn(`Model Deneme ${TryCount} Başarısız:`, E.message)
                            }
                            //Element
                            if (Data.length === 0) await Sleep(1000)
                        }
                        //Element
                        const Found = Data.find(Item => Normalize(Item.slug) === ModelSlug)
                        //Element
                        if (Found) {
                            //Element
                            Model_ID = Found.id
                        } else {
                            //Element
                            console.warn("Model Bulunamadı:", ModelSlug, "Mevcut:", Data.map(x => x.slug))
                            //Element
                            Model_ID = null
                        }
                    }
                    //Element
                    const Resim = Item["Resim"]
                    //Element
                    let Files = ""
                    //Element
                    if (Resim) {
                        //Element
                        const FileList = Resim.toString().split(",").map(f => ({ file: f.trim() }))
                        //Element
                        Files = window.JSON.stringify(FileList)
                    }
                    //Element
                    if (!ID) {
                        //Element
                        ID = 798
                        //Element
                        Sub_ID = 803
                    }
                    //Element
                    const Load = {
                        s1: 42,
                        //Element
                        s2: Brand_ID,
                        //Element
                        s3: Model_ID,
                        //Element
                        s4: ID,
                        //Element
                        s5: Sub_ID,
                        //Element
                        subject: Item["Başlık"],
                        //Element
                        price: "77",
                        //Element
                        oem: Item["OEM"],
                        //Element
                        modelStart: String(Item["Start"] || ""),
                        //Element
                        modelEnd: String(Item["End"] || ""),
                        //Element
                        partStatus: String(Item["Parça Durumu"] || "1"),
                        //Element
                        shortDescription: Item["Başlık"],
                        //Element
                        description: HTML,
                        //Element
                        payment: "4",
                        //Element
                        cargo: "2",
                        //Element
                        ["fileuploader-list-files"]: Files
                    }
                    //Element
                    const Controller = new AbortController()
                    //Element
                    const TimeoutID = setTimeout(() => Controller.abort(), 60000)
                    //Element
                    const Response = await fetch(
                        //Element
                        "https://otoseyhan.com/api/v1/resource/producted/add",
                        {
                            method: "POST",
                            //Element
                            headers: {
                                //Element
                                "Content-Type": "application/json",
                                //Element
                                "token": Token
                            },
                            //Element
                            body: window.JSON.stringify(Load),
                            //Element
                            signal: Controller.signal
                        }
                    )
                    //Element
                    clearTimeout(TimeoutID)
                    //Element
                    const FetchData = await Response.json()
                    //Element
                    if (FetchData?.status === 0) {
                        //Element
                        console.warn("API Hata Detayı:", FetchData.errors)
                        //Element
                        FetchData.errors.forEach((err, i) => console.warn(`Hata ${i}:`, err))
                        //Element
                        let Final = FetchData
                        //Element
                        if (FetchData.errors.some(e => e.includes("alt kategori"))) {
                            //Element
                            console.warn("Fallback: 798/803 İle Tekrar Deneniyor.")
                            //Element
                            const RetryController = new AbortController()
                            //Element
                            const RetryTimeoutID = setTimeout(() => RetryController.abort(), 60000)
                            //Element
                            const Retry = await fetch(
                                //Element
                                "https://otoseyhan.com/api/v1/resource/producted/add",
                                //Element
                                {
                                    //Element
                                    method: "POST",
                                    //Element
                                    headers: {
                                        //Element
                                        "Content-Type": "application/json",
                                        //Element
                                        "token": Token
                                    },
                                    //Element
                                    body: window.JSON.stringify({ ...Load, s4: 798, s5: 803 }),
                                    //Element
                                    signal: RetryController.signal
                                }
                            )
                            //Element
                            clearTimeout(RetryTimeoutID)
                            //Element
                            const RetryData = await Retry.json()
                            //Element
                            console.log("Yeniden Denendi:", RetryData)
                            //Element
                            Final = RetryData
                        }
                        //Element
                        if (Final?.errors?.length > 0) {
                            //Element
                            if (ErrorRef.current) {
                                //Element
                                ErrorRef.current.value += `\n✗ ${Item["ID"]} : Eklenmedi.`
                            }
                        } else {
                            //Element
                            console.log("İlan Eklendi (Retry):", Item["ID"])
                        }
                    } else if (FetchData?.errors?.length > 0) {
                        //Element
                        if (ErrorRef.current) {
                            //Element
                            ErrorRef.current.value += `\n✗ ${Item["ID"]} : Eklenmedi.`
                        }
                    } else {
                        //Element
                        console.log("İlan Eklendi:", Item["ID"])
                    }
                } catch (error) {
                    console.error("İstek Hatası:")
                    //Element
                    console.error("Status :", error.response?.status)
                    //Element
                    console.error("Data   :", error.response?.data)
                    //Element
                    console.error("Message:", error.message)
                    //Element
                    if (ErrorRef.current) {
                        //Element
                        ErrorRef.current.value += `\n✗ ${Item["Başlık"]}: Eklenmedi.`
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
    return Content
}
//Element
export default Default;