import React from 'react'
const testing= () => {
    alert("Sign up button clicked!");
}
let counter = 0;
function incrementCounter() {
    counter++;
    document.getElementById('counter-space').innerText = counter;
}
const Navbar = () => {
  return (
        <>
            {/* THIS IS THE NAVBAR FOR THE INDEX PAGE*/}
            <nav className="navbar navbar-expand-md bg-body-tertiary fixed-top">
                <div className="container-fluid">
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarTogglerDemo03"
                        aria-controls="navbarTogglerDemo03"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <a className="navbar-brand" href="#">
                        FoodStore
                    </a>
                    <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
                        <ul className="navbar-nav me-auto  mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">
                                    Home
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    About
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link disabled" aria-disabled="true">
                                    Shop
                                </a>
                            </li>
                        </ul>
                        <form className="d-flex" role="search">
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Search"
                                aria-label="Search"
                            />
                            <button className="btn btn-outline-success" type="submit">
                                Search
                            </button>
                        </form>
                        <a
                            className=" btn btn-outline-dark ms-2 sign-up-button"
                            href="signin.html"
                        >
                            Sign in
                        </a>
                        <a className=" btn btn-outline-warning ms-2 login-button" onClick={testing} id='link'>Sign up</a>
                        <button type="button" className="btn position-relative ms-2" onClick={incrementCounter}>
                            <i className="fa-solid fa-cart-shopping"></i>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-1 bg-danger" id='counter-space'>
                                
                                <span className="visually-hidden">unread messages</span>
                            </span>
                        </button>
                        

                    </div>
                </div>
            </nav>
        </>

    )
}

export default Navbar