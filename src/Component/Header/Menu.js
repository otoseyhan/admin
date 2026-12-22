//Install
import React, { useEffect, useState } from "react";
//Install
import Axios from "axios";
//Install
import { ReactComponent as M8042H } from "../../Media/Icon/014.svg";

//Element
function Menu() {
    //Element
    const [Data, SETData] = useState([])
    //Element
    const [Category, SETCategory] = useState([])
    //Element
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/brand")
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
    useEffect(() => {
        //Element
        const GET = async () => {
            //Element
            try {
                //Element
                const Fetch = await Axios.get("https://otoseyhan.com/api/v1/resource/category")
                //Element
                const DB = Fetch.data
                //Element
                SETCategory(DB)
            } catch (error) {
                //Element
                console.log(error)
            }
        }
        //Element
        GET()
    }, [])
    //Element
    const Content = React.createElement("ul", { className: "d-flex w-100 justify-content-start align-items-center p-0 m-0 k347lf" },
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/overview" },
                //Element
                "Genel"
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/about" },
                //Element
                "Kurumsal"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/cookie" },
                        //Element
                        "Çerez Politikaları",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/use" },
                        //Element
                        "Kullanım Koşulları",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/gdpr" },
                        //Element
                        "Kişisel Verilerin Korunması",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/agreement" },
                        //Element
                        "Hesap Sözleşmesi",
                        //Element
                        React.createElement(M8042H, {})
                    )
                )
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/categories" },
                //Element
                "Kategori"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                Category?.map((Item, Index) => {
                    //Element
                    const Target = "/sub/" + Item.ID
                    //Element
                    return React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative", key: Index },
                        //Element
                        React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: Target },
                            //Element
                            Item.Title,
                            //Element
                            React.createElement(M8042H, {})
                        )
                    )
                })
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/brand" },
                //Element
                "Marka"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/brand" },
                        //Element
                        "Markalar",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/brand" },
                        //Element
                        "Tümünü Göster",
                        //Element
                        React.createElement(M8042H, {})
                    ),
                    //Element
                    React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute" },
                        //Element
                        Data?.map((Item, Index) => {
                            //Element
                            const Target = "/model/" + Item.ID
                            //Element
                            return React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative", key: Index },
                                //Element
                                React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: Target },
                                    //Element
                                    Item.Title,
                                    //Element
                                    React.createElement(M8042H, {})
                                )
                            )
                        })
                    )
                )
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/product-order" },
                //Element
                "Ürünler"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/error-order" },
                        //Element
                        "Hatalı Ürünler",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/account" },
                //Element
                "Hesap"
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/blog-order" },
                //Element
                "Blog"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/blog" },
                        //Element
                        "Blog Ekle",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/blog-order" },
                        //Element
                        "Tümünü Göster",
                        //Element
                        React.createElement(M8042H, {})
                    )
                )
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/human-resource" },
                //Element
                "Kariyer"
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/excel" },
                //Element
                "API"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/excel" },
                        //Element
                        "OTO Seyhan",
                        //Element
                        React.createElement(M8042H, {})
                    ),
                    //Element
                    React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute" },
                        //Element
                        React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                            //Element
                            React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/excel" },
                                //Element
                                "Yeni Ürün Ekle",
                                //Element
                                React.createElement(M8042H, {})
                            )
                        ),
                        //Element
                        React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                            //Element
                            React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/excel-update" },
                                //Element
                                "Güncelleme",
                                //Element
                                React.createElement(M8042H, {})
                            )
                        )
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/otocikma" },
                        //Element
                        "OTO Çıkma",
                        //Element
                        React.createElement(M8042H, {})
                    ),
                    //Element
                    React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute" },
                        //Element
                        React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                            //Element
                            React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/otocikma" },
                                //Element
                                "Yeni Ürün Ekle",
                                //Element
                                React.createElement(M8042H, {})
                            )
                        )
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/image" },
                        //Element
                        "Resim Yükle",
                        //Element
                        React.createElement(M8042H, {})
                    )
                )
            )
        ),
        //Element
        React.createElement("li", { className: "float-start w-auto position-relative" },
            //Element
            React.createElement("a", { className: "float-start w-auto position-relative", href: "/help" },
                //Element
                "Yardım"
            ),
            //Element
            React.createElement("ul", { className: "float-start w-100 p-0 pt-2 pb-2 m-0 position-absolute yj724o" },
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/faq" },
                        //Element
                        "Soru Ekle",
                        //Element
                        React.createElement(M8042H, {})
                    )
                ),
                //Element
                React.createElement("li", { className: "float-start w-100 p-0 ps-3 pe-3 m-0 position-relative" },
                    //Element
                    React.createElement("a", { className: "d-flex w-100 justify-content-between align-items-center position-relative", href: "/faq" },
                        //Element
                        "Tümünü Göster",
                        //Element
                        React.createElement(M8042H, {})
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
export default Menu;