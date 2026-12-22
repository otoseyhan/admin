//Install
import React, { useEffect, useState } from "react";
//Install
import SET from "../Function/SET";

//Element
function Default() {
    //Element
    const [Data, SETData] = useState({ Email: "", Password: "" })
    //Element
    useEffect(() => {
        //Element
        document.title = "OTO Seyhan : Yönetim Konsoluna Bağlan"
    }, [])
    //Element
    const Submit = async (e) => {
        //Element
        e.preventDefault()
        //Element
        const DB = Data
        //Element
        if (DB.Email === "info@otoseyhan.com" && DB.Password === "6x5uzwn4mw71") {
            //Element
            SET("K6jB81btK0cw", "E55o7MhPX9ru", 365)
            //Element
            sessionStorage.setItem("Admin", "6x5uzwn4mw71")
            //Element
            window.location.href = "/overview"
        }
    }
    //Element
    const Content = React.createElement("form", { className: "d-flex w-100 flex-column justify-content-center align-items-center p-0 m-0 c479ca", onSubmit: Submit },
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 d835tf" },
            //Element
            React.createElement("input", { className: "float-start w-100 p-0 ps-4 pe-4 m-0 y9sw59", placeholder: "E-mail", value: Data.Email, onChange: (e) => SETData(prev => ({ ...prev, Email: e.target.value })), type: "email", required: true })
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 d835tf" },
            //Element
            React.createElement("input", { className: "float-start w-100 p-0 ps-4 pe-4 m-0 mt-4 y9sw59", placeholder: "Şifre", value: Data.Password, onChange: (e) => SETData(prev => ({ ...prev, Password: e.target.value })), type: "password", required: true })
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 text-end d835tf" },
            //Element
            React.createElement("a", { className: "float-end w-100 p-0 m-0 mt-3 text-end lh-1 k5h5x5", href: "/" },
                //Element
                "Şifremi Unuttum"
            )
        ),
        //Element
        React.createElement("div", { className: "float-start w-100 p-0 m-0 d835tf" },
            //Element
            React.createElement("button", { className: "float-start w-100 p-0 m-0 mt-4 p2076q", type: "submit" },
                //Element
                "Gönder"
            )
        )
    )
    //Element
    return (
        Content
    )
}
//Element
export default Default;