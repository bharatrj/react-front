
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:24:08 GMT+0530 (India Standard Time)
 * Function Component: Table file of Product...
*/
import React, { useState } from 'react';

export default function FilterProductTable({ Data = {}, handleOnChange = () => { }, handleSubmit = () => { }, handleButtonClick = () => { } }) {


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
                        <label htmlFor='price_from'>Please enter price from<span>*</span></label>
                        <input
                            type='text'
                            id='price_from'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.price_from}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.price_from}</span>
                    </div>
                    <div className='col-6'>
                        <label htmlFor='price_to'>Please enter price to<span>*</span></label>
                        <input
                            type='text'
                            id='price_to'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.price_to}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.price_to}</span>
                    </div>
                    <div className='col-6'>
                        <label htmlFor='weight_from'>Please enter weight from<span>*</span></label>
                        <input
                            type='text'
                            id='weight_from'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.weight_from}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.weight_from}</span>
                    </div>
                    <div className='col-6'>
                        <label htmlFor='weight_to'>Please enter weight to<span>*</span></label>
                        <input
                            type='text'
                            id='weight_to'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.weight_to}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.weight_to}</span>
                    </div>
                    <div className='col-6'>
                        <label htmlFor='stock_from'>Please enter stock_from<span>*</span></label>
                        <input
                            type='text'
                            id='stock_from'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.stock_from}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.stock_from}</span>
                    </div>
                    <div className='col-6'>
                        <label htmlFor='stock_to'>Please enter stock to<span>*</span></label>
                        <input
                            type='text'
                            id='stock_to'
                            className=''
                            autoComplete="true"
                            maxLength='64'
                            value={Data.stock_to}
                            onChange={(e) => { handleOnChangeError(e.target.id, e.target.value, e) }}
                            onBlur={() => {/** we can validate data here */ }}
                        />
                        <span>{Errors.stock_to}</span>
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
        </React.Fragment>
    )
}

//  file end here ---