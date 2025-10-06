
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:24:08 GMT+0530 (India Standard Time)
 * Function Component: Table file of Product...
*/
import React, { useState } from 'react';

export default function AddEditProductForm({ ModalTitle = "", Data = {}, handleOnChange = () => { }, handleSubmit = () => { }, handleButtonClick = () => { } }) {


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
                <h5>{`${ModalTitle} Product`}</h5>
                <div className='col-12'>
                    <form className='row' action={(e) => { e.preventDefault(); handleSubmitError() }}>
                        <div className='col-6'>
                            <label htmlFor='name'>Please enter name<span>*</span></label>
                            <input
                                type='text'
                                id='name'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.name}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.name}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='description'>Please enter description<span>*</span></label>
                            <input
                                type='text'
                                id='description'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.description}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.description}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='image'>Please enter image<span>*</span></label>
                            <input
                                type='text'
                                id='image'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.image}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.image}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='usage'>Please enter usage<span>*</span></label>
                            <input
                                type='text'
                                id='usage'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.usage}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.usage}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='other'>Please enter other<span>*</span></label>
                            <input
                                type='text'
                                id='other'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.other}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.other}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='price'>Please enter price<span>*</span></label>
                            <input
                                type='text'
                                id='price'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.price}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.price}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='weight'>Please enter weight<span>*</span></label>
                            <input
                                type='text'
                                id='weight'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.weight}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.weight}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='stock'>Please enter stock<span>*</span></label>
                            <input
                                type='text'
                                id='stock'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.stock}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.stock}</span>
                        </div>
                        <div className='col-6'>
                            <label htmlFor='status'>Please enter status<span>*</span></label>
                            <input
                                type='text'
                                id='status'
                                className=''
                                autoComplete="true"
                                maxLength='64'
                                value={Data.status}
                                onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                                onBlur={() => {/** we can validate data here */ }}
                            />
                            <span>{Errors.status}</span>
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