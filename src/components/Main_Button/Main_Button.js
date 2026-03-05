import React from "react";
import './Main_Button.css'

export class Main_Button extends React.Component {

    constructor(props) {
        super(props);
        this.state = { buttonText: "Light" }

        this.click = this.Func.bind(this);
    }

    Func() {
        if (this.state.buttonText === "Light") {
            this.setState({ buttonText: "Dark" })
            document.body.classList.add("Dark")
        }
        else {
            this.setState({ buttonText: "Light" })
            document.body.classList.remove("Dark")
        }
    }

    render() {
        return (
            <button onClick={this.click}>
                {this.state.buttonText}
            </button>
        )
    }
}