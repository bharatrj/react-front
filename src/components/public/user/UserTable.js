
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:23:40 GMT+0530 (India Standard Time)
 * Function Component: Table file of User...
*/
import React from 'react';
import Config from 'Config';


export default function UserTable({ Data = [], handleOnClickAdd = () => {}, handleOnClickEdit = () => {}, handleOnClickDelete = () => {} }) {

    return (
        <React.Fragment>
            <div className='custome-table'>
                {handleOnClickAdd && <button className='primary' onClick={() => { handleOnClickAdd() }}>Add</button>}
                    <table>
                        <thead>
                            <tr>
                                <th className='w5'>Sr no</th>
								<th className='w10'>{"fullname"}</th>
								<th className='w10'>{"mobileno"}</th>
								<th className='w10'>{"birthdate"}</th>
								<th className='w10'>{"gender"}</th>
								<th className='w10'>{"email"}</th>
								<th className='w10'>{"avatar"}</th>
                                {(handleOnClickEdit || handleOnClickDelete) && <th className='w10'>Action</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {
                                Data?.length > 0 ?
                                    Data.map((item, index) =>
                                        <tr key={index}>
                                            <th className='w5'>{index + 1}</th>
											<th className='w10'>{item.fullname}</th>
											<th className='w10'>{item.mobileno}</th>
											<th className='w10'>{item.birthdate}</th>
											<th className='w10'>{item.gender}</th>
											<th className='w10'>{item.email}</th>
											<th className='w20'><img src={Config.BackEndImgURL + item.avatar} height={"150px"} /></th>
                                            {(handleOnClickEdit || handleOnClickDelete) &&
                                                <th className='w10'>
                                                    {handleOnClickEdit && <button className='warn' onClick={() => { handleOnClickEdit(item, index) }}>Update</button>}
                                                    {handleOnClickDelete && <button className='fail' onClick={() => { handleOnClickDelete(item, index) }}>Delete</button>}
                                                </th>
                                            }
                                        </tr>)
                                    : <tr className="">
                                        <td colSpan={8}>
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