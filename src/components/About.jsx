import React from "react"
export default class About extends React.Component{
    render(){
  return(
    < >
      {/* <h2>About KFC</h2>
      <p>
        KFC is home to the world’s most finger lickin’ good chicken.
        Made with the Colonel’s secret recipe.
      </p> */}
       <div id="free_container">
                <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" id="free_img"></img>
                <h1 id="save_heading">Save More as Your Order</h1>
                <h1 id="zinger_geading">FREE CLASSIC ZINGER</h1>
                <h1 id="offer_heading">Min. Order Value 499</h1>
                <h1 id="view_heading">View Details</h1>
                <button id="apply_button">Apply Offer</button>
            </div>
    </>
  )
    }
}

