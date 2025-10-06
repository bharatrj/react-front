import React from 'react'

export default function ProductCard({ Data = [], handleOnClickAdd = () => { }, handleOnClickEdit = () => { }, handleOnClickDelete = () => { } }) {

    return (
        <div className='row'>
            <React.Fragment>
                {
                    Data?.length > 0
                        ? Data.map((item, index) =>
                            <div className='col-6' key={index}>
                                <img src={item.image} height={'150px'} />
                                <div className='row'>{item.name}</div>
                                <div className='row'> Description : {item.description}</div>
                                <div className='row'>
                                    <div className='col-6'>Price :- {item.price}</div>
                                    <div className='col-6'>Weight :- {item.weight}</div>
                                    <div className='col-6'>Stock :- {item.stock}</div>
                                    <div className='col-6'>Status :- {item.status}</div>
                                </div>
                                <div className='row'>Usage : {item.usage}</div>
                                <div className='row'>Note ; {item.other}</div>
                                <div className='col-6'><button className='warn' onClick={() => { handleOnClickEdit(item, index) }}>Update</button></div>
                                <div className='col-6'><button className='fail' onClick={() => { handleOnClickDelete(item, index) }}>Delete</button></div>
                            </div>
                        )
                        : <React.Fragment></React.Fragment>
                }
            </React.Fragment>
            <div className='col-6 p-5' style={{ 'cursor': 'pointer' }} onClick={() => { handleOnClickAdd() }} >+</div>
        </div>
    )
}
