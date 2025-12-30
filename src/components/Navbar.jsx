import React from "react";
export default class Navbar extends React.Component{
    render(){
        return <>
        <div id="navbar_container">
                <hr /><nav id="loc_navbar">
                    <img src="data:image/png;base64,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" alt="" id="loc_img"/>
                    location-map    Allow location access for local store menu and promos
                </nav>
                <button id="set_loc_btn">set location</button>
        </div>
        <div id="kfc_navbar">
            <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="kfcImg" id="kfc_font_img"/>
            <p id="menu_para" className="menu_deals_class">Menu</p>
            <p id="deals_para" className="menu_deals_class">Deals</p>
            <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="signup_img"id="signupimg" />
            <p id="signup_para" className="menu_deals_class">Sign in</p>
            <hr />
        </div>
        <div id="start_order_container">
        <h4 id="order_heading">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h4>
        <button id="order_btn"><span id="startbtn_span">Start order</span></button>
        </div>
        </>
    }
}