
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:23:40 GMT+0530 (India Standard Time)
 * Function Component: Table file of User...
*/
import React, { useState } from 'react';

export default function AddEditUserForm({ ModalTitle = "", Data = {}, handleOnChange = () => { }, handleSubmit = () => { }, handleButtonClick = () => { } }) {


    const [Errors, setErrors] = useState({});


    const handleOnChangeError = (name, value, e, error) => {
        if (error) {
            const data = {};
            data[name] = error
            setErrors(data);
        } else {
            handleOnChange(name, value, e);
        }
    }

    const handleSubmitError = () => {
        if (Object.keys(Errors).length === 0) {
            handleSubmit();
        } else {
            // react.model('please enter valid data'); // for user notification
        }
    }


    return (
        <React.Fragment>
            <div className=''>
                <h5>{`${ModalTitle} User`}</h5>
                <div className='col-12'>
                    <form className='row' action={(e) => { e.preventDefault(); handleSubmitError() }}>
                        <div className='col-6'>
                            <label htmlFor='fullname'>Please enter fullname<span>*</span></label>
                            <input
                                type='text'
                                id='fullname'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.fullname}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.fullname}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='mobileno'>Please enter mobileno<span>*</span></label>
                            <input
                                type='text'
                                id='mobileno'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.mobileno}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.mobileno}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='email'>Please enter email<span>*</span></label>
                            <input
                                type='text'
                                id='email'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.email}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.email}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='password'>Please enter password<span>*</span></label>
                            <input
                                type='text'
                                id='password'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.password}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.password}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='birthdate'>Please enter birthdate<span>*</span></label>
                            <input
                                type='text'
                                id='birthdate'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.birthdate}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.birthdate}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='gender'>Please enter gender<span>*</span></label>
                            <input
                                type='text'
                                id='gender'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.gender}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.gender}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='referralcode'>Please enter referralcode<span>*</span></label>
                            <input
                                type='text'
                                id='referralcode'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.referralcode}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.referralcode}</span>
                        </div>
                        <button className='col-6 ' onClick={(e) => { e.preventDefault(); handleSubmitError() }}>
                            Submit
                        </button>
                        <button className='col-6 ' onClick={(e) => { e.preventDefault(); handleButtonClick() }}>
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </React.Fragment>
    )
}

//  file end here ---