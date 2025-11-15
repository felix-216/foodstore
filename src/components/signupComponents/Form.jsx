import React from 'react'

const Form = () => {
  return (
    <>
        <div className="form">
            <form action="">
                <div className="form-floating mb-3">
                    <div className="form-floating mb-3">
                        <input
                            type="email"
                            className="form-control rounded-0"
                            id="floatingInputValue"
                            placeholder="name@example.com"
                            defaultValue="test@example.com"
                        />
                        <label htmlFor="floatingInputValue">Email</label>
                    </div>
                    <div className="row">
                        <div className="form-floating col-8">
                            <input
                                type="password"
                                className="form-control rounded-0"
                                id="floatingInputValue"
                                placeholder="......."
                                defaultValue="test@example.com"
                            />
                            <label htmlFor="floatingInputValue">Password</label>
                        </div>
                        <div className="col-4">
                            <button className="col-12 btn btn-lg sign-in-button rounded-0">
                                Show
                            </button>
                        </div>
                    </div>
                    {/* FOR SIGN UP */}
                    <div className="password-requirements">
                        <span>Password requirements: </span>
                        <ul>
                            <li>At least 8 characters long</li>
                            <li>Contains both uppercase and lowercase letters</li>
                            <li>Includes at least one number</li>
                            <li>Has at least one special character (e.g., !, @, #, $)</li>
                        </ul>
                    </div>
                    <div className="row mb-3">
                        <div className="form-floating col-8">
                            <input
                                type="password"
                                className="form-control rounded-0"
                                id="floatingInputValue"
                                placeholder="......."
                                defaultValue="test@example.com"
                            />
                            <label htmlFor="floatingInputValue">Confirm password</label>
                        </div>
                        <div className="col-4">
                            <button className="col-12 btn btn-lg sign-in-button rounded-0">
                                Show
                            </button>
                        </div>
                    </div>
                    <div className="form-floating mb-3">
                        <select
                            className="form-select rounded-0"
                            id="floatingSelect"
                            aria-label="Floating label select example"
                        >
                            <option selected="">Select state of residence</option>
                            <option value={1}>Abuja</option>
                            <option value={2}>Lagos</option>
                            <option value={3}>Rivers</option>
                        </select>
                        <label htmlFor="floatingSelect">State</label>
                    </div>
                    <div>
                        <button className="col-12 btn btn-lg sign-in-button rounded-0">
                        <i className="fa-solid fa-user-plus" /> Join now
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </>
  )
}

export default Form