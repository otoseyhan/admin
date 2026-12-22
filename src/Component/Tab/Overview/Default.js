//Install
import React, { useEffect, useState } from "react";
//Install
import Axios from "axios";
//Install
import { useNavigate } from "react-router-dom";
//Install
import { Container, Row, Col } from "react-bootstrap";
//Install
import Header from "../../Header";
//Install
import Card from "./Card";
//Install
import Footer from "../../Footer";

//Element
function Default() {
    //Element
    const [Category, SETCategory] = useState([])
    //Element
    const [Brand, SETBrand] = useState([])
    //Element
    const [Product, SETProduct] = useState([])
    //Element
    const [Blog, SETBlog] = useState([])
    //Element
    const [User, SETUser] = useState([])
    //Element
    useEffect(() => {
        //Element
        document.title = "OTO Seyhan - Yönetim Konsoluna Bağlan"
    }, [])
    //Element
    useEffect(() => {
        //Element
        try {
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/category/count")
                //Element
                SETCategory(Fetch.data.Total)
            }
            //Element
            GET()
        } catch (error) {
            //Element
            console.log(error)
        }
    }, [])
    //Element
    useEffect(() => {
        //Element
        try {
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/brand/count")
                //Element
                SETBrand(Fetch.data.Total)
            }
            //Element
            GET()
        } catch (error) {
            //Element
            console.log(error)
        }
    }, [])
    //Element
    useEffect(() => {
        //Element
        try {
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/product/count")
                //Element
                SETProduct(Fetch.data.Total)
            }
            //Element
            GET()
        } catch (error) {
            //Element
            console.log(error)
        }
    }, [])
    //Element
    useEffect(() => {
        //Element
        try {
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/blog/count")
                //Element
                SETBlog(Fetch.data.Total)
            }
            //Element
            GET()
        } catch (error) {
            //Element
            console.log(error)
        }
    }, [])
    //Element
    useEffect(() => {
        //Element
        try {
            //Element
            const GET = async () => {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/users/count")
                //Element
                SETUser(Fetch.data.Total)
            }
            //Element
            GET()
        } catch (error) {
            //Element
            console.log(error)
        }
    }, [])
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
    const Content = React.createElement("div", { className: "float-start w-100 p-0 m-0 v9339k" },
        //Element
        React.createElement(Header, { ID: "0", Title: "Merhaba", Status: D767O5 }),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 q0r45m" },
            //Element
            React.createElement(Container, {},
                //Element
                React.createElement(Row, {},
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: Category, Title: "Kategori", Target: "/" })
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: Brand, Title: "Marka", Target: "/" })
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: Product, Title: "Ürün", Target: "/" })
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: Blog, Title: "Blog", Target: "/" })
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: User, Title: "Hesap", Target: "/" })
                    ),
                    //Element
                    React.createElement(Col, { md: 2 },
                        //Element
                        React.createElement(Card, { ID: "1", Title: "Admin", Target: "/" })
                    ),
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