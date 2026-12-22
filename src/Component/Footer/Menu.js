//Install
import React, { Component } from "react";

//Element
class Menu extends Component {
    //Element
    render() {
        //Element
        const Content = React.createElement("ul", { className: "d-flex w-100 justify-content-end align-items-center p-0 m-0 v69wj1" },
            //Element
            React.createElement("li", { className: "float-start w-auto" },
                //Element
                React.createElement("a", { className: "float-end w-auto p-0 m-0 r40483", href: "/overview" },
                    //Element
                    "Turkish"
                )
            ),
            //Element
            React.createElement("li", { className: "float-start w-auto" },
                //Element
                React.createElement("a", { className: "float-end w-auto p-0 m-0 ms-4 r40483", href: "/" },
                    //Element
                    "English"
                )
            )
        )
        //Element
        return (
            Content
        );
    }
}
//Element
export default Menu;