import React from 'react'

const Firstrow = () => {
  return (
    <>
        
  {/* THIS IS THE FIRST ROW  */}
    <div className=" row mt-5 first-row mb-1">
        <div className=" col-md-8  first-col ">
            <div className="ms-auto first-image">
                <img
                    src="images/image1.jpg"
                    alt="an image of food"
                    className=" first-image small-screen-resizing"
                />
            </div>
        </div>
        <div className=" col-md-4 first-col  height-resizing">
            <h1>Monopoly at FdS' Is Back! Play Now!</h1>
            <span className="general-font-size">
                Don't forget to register in the app before you play!{" "}
                <b>You could win cash, free food, tech, sports and travel prizes</b>
            </span>
            <span className="general-font-size">
                —plus 1000s more. Order from the Monopoly menu and play today!*
            </span>
            <div className=" mt-3 third-paragraph">
                <span>
                    *No purch. nec. U.S./DC, 18+. Subj. to rules in app + at{" "}
                    <a href="#">playatmcd.com.</a> Check rules for important details +{" "}
                    <a href="#">amoe.playatmcd.com</a> to play w/o purchase. Bonus Play
                    ends 11/2/25; all play ends 11/23/25. MONOPOLY ™, ® &amp; © Hasbro
                </span>
            </div>
            <div className="mt-4 ms-4">
                <button className="btn btn-warning btn-lg">Order in the app</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default Firstrow