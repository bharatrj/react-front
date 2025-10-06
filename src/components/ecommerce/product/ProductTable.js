
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:24:08 GMT+0530 (India Standard Time)
 * Function Component: Table file of Product...
*/
import React from 'react';
import Config from 'Config';


export default function ProductTable({ Data = [], handleOnClickAdd = () => {}, handleOnClickEdit = () => {}, handleOnClickDelete = () => {} }) {

    return (
        <React.Fragment>
            <div className='custome-table'>
                {handleOnClickAdd && <button className='primary' onClick={() => { handleOnClickAdd() }}>Add</button>}
                    <table>
                        <thead>
                            <tr>
                                <th className='w5'>Sr no</th>
								<th className='w10'>{"image"}</th>
								<th className='w10'>{"name"}</th>
								<th className='w10'>{"description"}</th>
								<th className='w10'>{"usage"}</th>
								<th className='w10'>{"other"}</th>
								<th className='w10'>{"price"}</th>
								<th className='w10'>{"weight"}</th>
								<th className='w10'>{"stock"}</th>
								<th className='w10'>{"status"}</th>
                                {(handleOnClickEdit || handleOnClickDelete) && <th className='w10'>Action</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {
                                Data?.length > 0 ?
                                    Data.map((item, index) =>
                                        <tr key={index}>
                                            <th className='w5'>{index + 1}</th>
											<th className='w20'><img src={Config.BackEndImgURL + item.image} height={"150px"} /></th>
											<th className='w10'>{item.name}</th>
											<th className='w10'>{item.description}</th>
											<th className='w10'>{item.usage}</th>
											<th className='w10'>{item.other}</th>
											<th className='w10'>{item.price}</th>
											<th className='w10'>{item.weight}</th>
											<th className='w10'>{item.stock}</th>
											<th className='w10'>{item.status}</th>
                                            {(handleOnClickEdit || handleOnClickDelete) &&
                                                <th className='w10'>
                                                    {handleOnClickEdit && <button className='warn' onClick={() => { handleOnClickEdit(item, index) }}>Update</button>}
                                                    {handleOnClickDelete && <button className='fail' onClick={() => { handleOnClickDelete(item, index) }}>Delete</button>}
                                                </th>
                                            }
                                        </tr>)
                                    : <tr className="">
                                        <td colSpan={11}>
                                            No record found
                                        </td>
                                    </tr>
                            }
                        </tbody>
                    </table>
            </div>
        </React.Fragment>
    )
}

//  file end here ---