import React from 'react'

const Secondrow = () => {
  return (
    <>
        {/* THIS IS THE SECOND ROW */}
        <div className="row second-row">
            <div className="col-md-7 second-col ms-3">
                <div>
                    <img
                        src="images/image2.jpg"
                        alt="an image of burger"
                        className=" first-image small-screen-resizing rounded-1"
                    />
                </div>
            </div>
            <div className="col-md-4">
                <div>
                    <h1>Get your McD’s anywhere you want</h1>
                    <span className="d-inline-block mt-2 general-font-size">
                        Searching for a way to have McDonald’s brought to you without
                        downloading an app? Order with McDonald’s Delivery, a quick and easy
                        way to enjoy all of your favorites wherever you are. If you want to
                        earn points for your order, place your order in{" "}
                        <a href="#">the app</a>.*
                    </span>
                </div>
                <div className="mt-3 third-paragraph">
                    <span>
                        *You will not earn points when ordering delivery through this website.
                        To earn points on your delivery order, order McDelivery in the
                        McDonald's app. Prices for delivery may be higher than at restaurants.
                        Delivery/other fees may apply.
                    </span>
                </div>
                <div className="mt-4 ms-4">
                    <button className="btn btn-warning btn-lg">Order Delivery</button>
                </div>
            </div>
        </div>
    </>

  )
}

export default Secondrow