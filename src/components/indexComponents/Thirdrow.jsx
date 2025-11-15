import React from 'react'

const Thirdrow = () => {
  return (
    <>
        {/* THIS IS THE THIRD ROW */}
        <div>
            <div className="row third-row ms-1">
                <div className="col-md-8 third-col">
                    <div>
                        <img
                            src="images/image3.jpg"
                            alt="an image of fries and burger"
                            className=" first-image small-screen-resizing rounded-1"
                        />
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="general-font-size">
                        <h1>Snack Wrap® is back</h1>
                        <span>
                            After 9 years of asking, you win. Choose between a Ranch Snack Wrap
                            and Spicy Snack Wrap, or double up and enjoy one of each. Waiting
                            has a way of working up an appetite.
                        </span>
                    </div>
                    <div className="general-font-size">
                        <span className="d-inline-block mt-5">
                            PS: It’s all thanks to you, sorry it took so long.
                        </span>
                    </div>
                    <div className="mt-4 ms-4">
                        <button className="btn btn-warning btn-lg">Order Delivery</button>
                    </div>
                </div>
            </div>
        </div>
    </>

  )
}

export default Thirdrow