
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:23:40 GMT+0530 (India Standard Time)
 * Function Component: Table file of User...
*/
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Drawer from 'Component/Widgets/Drawer';
import FilterUserTable from './FilterUserTable';
import UserTable from './UserTable';
import AddEditUserForm from './AddEditUserForm';
import {
    addUser,
    editUser,
    deleteUser,
    listUser,
// } from 'Store/public/user/Action';
} from 'Store/public/user/localIndex';


const UserIndexCompo = () => {


    const InitialFilterState = {
        fullname: '',
        mobileno: '',
        email: '',
        gender: '',
        birthdate_from: '',
        birthdate_to: '',
        referralcode: '',
    };

    const InitialState = {
        fullname: '',
        mobileno: '',
        email: '',
        password: '',
        birthdate: '',
        gender: '',
        referralcode: '',
    };

    const [show, setShow] = useState(false);
    const [ModalTitle, setModalTitle] = useState();
    const [FilterData, setFilterData] = useState({ ...InitialFilterState });
    const [State, setState] = useState({ ...InitialState });


    const dispatch = useDispatch();
    const { loading, ListUser, AddUser, EditUser, DeleteUser } = useSelector((state) => state.UserReducer);

    useEffect(() => {
        if (Object.keys(ListUser).length === 0) {
            handleSubmitFilter(FilterData);
        }
    }, []);


    useEffect(() => {

        //condition to stop trigger code at initial time so this hook can work as componentWillUpadate
        if (Object.keys(ListUser).length > 0) {
            handleClearAddEdit();
            handleSubmitFilter(FilterData);
        }
    }, [AddUser, EditUser, DeleteUser]);


    const handleOnChangeFilter = (name, value, e) => {
        const data = { ...FilterData };
        data[name] = value;
        setFilterData({ ...data });
    }

    const handleSubmitFilter = (data = FilterData) => {
        const ReqData = {};
        Object.keys(data).forEach((column) => {
            if (data[column] !== "") {
                ReqData[column] = data[column];
            }
        });
        dispatch(listUser({ ...ReqData }));
    }

    const handleClearFilter = () => {
        setFilterData({ ...InitialFilterState });
        handleSubmitFilter(InitialFilterState);
    }


    const handleOnClickAdd = () => {
        setModalTitle('Add');
        setShow(true);
    }

    const handleOnClickEdit = (DataItem, index) => {
        setModalTitle('Edit');
        setState({ ...DataItem });
        setShow(true);
    }

    const handleOnChangeAddEdit = (name, value, e) => {
        const data = { ...State };
        data[name] = value;
        setState({ ...data });
    }

    const handleSubmitAddEdit = () => {
        if (!loading && ModalTitle === 'Add') {
            dispatch(addUser({ ...State }));
        } else if (!loading && ModalTitle === 'Edit') {
            dispatch(editUser({ ...State }));
        }
    }

    const handleClearAddEdit = () => {
        setState({ ...InitialState });
        setModalTitle();
        setShow(false);
    }


    const handleOnClickDelete = (DataItem, index) => {
        setState({ ...DataItem });
        setShow(true);
    }

    const handleOnClickConfirmDelete = () => {
        dispatch(deleteUser(State.id));
    }


    return (
        <div>
            <h1>User</h1>

            <FilterUserTable
                Data={FilterData}
                handleOnChange={handleOnChangeFilter}
                handleSubmit={handleSubmitFilter}
                handleButtonClick={handleClearFilter}
            />

            <UserTable
                Data={ListUser?.response}
                setModalTitle={setModalTitle}
                handleOnClickAdd={handleOnClickAdd}
                handleOnClickEdit={handleOnClickEdit}
                handleOnClickDelete={handleOnClickDelete}
            />

            {
                show === true
                    ? (ModalTitle === 'Add' || ModalTitle === 'Edit')
                        ? <Drawer
                            placement='right'
                            width='50%'
                            open={show}
                            onClose={handleClearAddEdit}
                        >
                            {
                                <AddEditUserForm
                                    Data={State}
                                    ModalTitle={ModalTitle}
                                    handleOnChange={handleOnChangeAddEdit}
                                    handleSubmit={handleSubmitAddEdit}
                                    handleButtonClick={handleClearAddEdit}
                                />
                            }
                        </Drawer>
                        : <div>
                            are you sure to delete item ?
                            <form action={(e) => { e.preventDefault(); handleOnClickConfirmDelete(); }}>
                                <button className='col-6 ' onClick={(e) => { e.preventDefault(); handleOnClickConfirmDelete(); }}>
                                    Delete
                                </button>
                                <button className='col-6 ' onClick={(e) => { e.preventDefault(); setShow(false); }}>
                                    Cancel
                                </button>
                            </form>
                        </div>
                    : <React.Fragment></React.Fragment>
            }
        </div>
    )
}

export default UserIndexCompo;
