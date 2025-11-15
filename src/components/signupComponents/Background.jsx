import React from 'react'
import Form from './Form'

const Background = () => {
  return (
    <>
        <div className="background-image d-flex justify-content-center align-items-center">
            <div className="login-section-wrapper col-md-4">
                <div className="logo-image">
                    <div className="logo-on-login-form ">
                        <img
                        src="images/image8.png"
                        alt="Logo"
                        className="logo-on-login-form"
                        />
                    </div>
                </div>
                <div className="login-form-wrapper pb-5">
                    <div className="holder">
                        <p className="dark-font">Join</p>
                        <p>
                            Already a member?{" "}
                            <a href="signin.html" className=" forgot-password-link">
                                Sign in
                            </a>
                        </p>
                        {/*  This is the form for the sign up page*/}
                        < Form />
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Background