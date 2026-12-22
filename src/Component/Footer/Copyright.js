//Install
import React, { Component } from "react";
//Install
import propTypes from "prop-types";

//Element
class Copyright extends Component {
    //Element
    render() {
        //Element
        const { Title } = this.props
        //Element
        const Content = React.createElement("p", { className: "float-start w-100 p-0 m-0 r40483" },
            //Element
            Title
        )
        //Element
        return (
            Content
        );
    }
}
//Element
Copyright.propTypes = {
    ID: propTypes.string.isRequired,
    Title: propTypes.string.isRequired
}
//Element
export default Copyright;