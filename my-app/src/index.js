import React from "react";
import ReactDOM from "react-dom/client";
import "./my.css"; 
// [중요] components 폴더 안에 있는 파일을 불러옵니다.
import MyAjax from "./components/MyAjax"; 

const myComponent = <MyAjax />;

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(myComponent);