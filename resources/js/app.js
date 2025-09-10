require('./bootstrap');

import React from "react";
import ReactDOM from "react-dom";
import Submitform from "./components/Submitform"; // adjust path if needed

if (document.getElementById("app")) {
    ReactDOM.render(
        <React.StrictMode>
            <Submitform />
        </React.StrictMode>,
        document.getElementById("app")
    );
}
