import React from 'react';

export default function CustomizedTable({ Data = [], handleOnClickAdd = () => { }, handleOnClickEdit = () => { }, handleOnClickDelete = () => { } }) {

    const ColumnNames = Object.keys(Data?.[0]);

    return (
        <div className='custome-table'>
            {handleOnClickAdd && <button onClick={() => { handleOnClickAdd() }}>Add</button>}

            {
                Data?.length > 0 ?
                    <table>
                        <thead>
                            <tr>
                                <th id='col-first'>Sr no</th>
                                {ColumnNames.map((Column) => <th id='col-01'>{Column}</th>)}
                                {(handleOnClickEdit || handleOnClickDelete) && <th id='col-last'>Action</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {
                                Data.map((item, index) =>
                                    <tr key={index}>
                                        <th id='col-first'>{index + 1}</th>
                                        {ColumnNames.map((Column) => <th id='col-01'>{item[Column]}</th>)}
                                        {(handleOnClickEdit || handleOnClickDelete) &&
                                            <th id='col-last'>
                                                {handleOnClickEdit && <button onClick={() => { handleOnClickEdit(item) }}>Update</button>}
                                                {handleOnClickDelete && <button onClick={() => { handleOnClickDelete(item) }}>Delete</button>}
                                            </th>
                                        }
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>

                    : <React.Fragment></React.Fragment>

            }
        </div>
    )
}
