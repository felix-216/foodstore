import React from 'react'

const Fourthrow = () => {
  return (
    <>
        {/* THIS IS THE FOURTH ROW */}
        <div className=" row mt-5 fourth-row ms-1 mb-5 ">
            <div className=" col-md-8  fourth-col ">
                <div>
                    <img
                        src="images/image4.jpg"
                        alt="an image of food"
                        className=" first-image small-screen-resizing rounded-1"
                    />
                </div>
            </div>
            <div className=" col-md-4 first-col ">
                <h1>New: Faster Faves, Only in the App</h1>
                <span className="general-font-size">
                    We now prep when you’re on the way if you choose Curbside, Front
                    Counter—or dine in for Table Service. Just order ahead in the app to
                    save time. Because waiting in line for faves? Not our thing either.*
                </span>
                <div className=" mt-3 third-paragraph">
                    <span>*At participating McDonald’s.</span>
                </div>
                <div className="mt-4 ms-4">
                    <button className="btn btn-warning btn-lg">
                        Order Ahead In The App
                    </button>
                </div>
            </div>
        </div>
    </>

  )
}

export default Fourthrow