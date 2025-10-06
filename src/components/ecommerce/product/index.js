
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:24:08 GMT+0530 (India Standard Time)
 * Function Component: Table file of Product...
*/
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Drawer from 'Component/Widgets/Drawer';
import FilterProductTable from './FilterProductTable';
import ProductCardList from './ProductCardList';
import AddEditProductForm from './AddEditProductForm';
import {
    addProduct,
    editProduct,
    deleteProduct,
    listProduct,
    // } from 'Store/ecommerce/product/Action';
} from 'Store/ecommerce/product/localIndex';


const ProductIndexCompo = () => {


    const InitialFilterState = {
        name: '',
        description: '',
        image: '',
        usage: '',
        other: '',
        price_from: '',
        price_to: '',
        weight_from: '',
        weight_to: '',
        stock_from: '',
        stock_to: '',
        status: '',
    };

    const InitialState = {
        name: '',
        description: '',
        image: '',
        usage: '',
        other: '',
        price: '',
        weight: '',
        stock: '',
        status: '',
    };

    const [show, setShow] = useState(false);
    const [ModalTitle, setModalTitle] = useState();
    const [FilterData, setFilterData] = useState({ ...InitialFilterState });
    const [State, setState] = useState({ ...InitialState });


    const dispatch = useDispatch();
    const { loading, ListProduct, AddProduct, EditProduct, DeleteProduct } = useSelector((state) => state.ProductReducer);

    useEffect(() => {
        if (Object.keys(ListProduct).length === 0) {
            handleSubmitFilter(FilterData);
        }
    }, []);


    useEffect(() => {

        //condition to stop trigger code at initial time so this hook can work as componentWillUpadate
        if (Object.keys(ListProduct).length > 0) {
            handleClearAddEdit();
            handleSubmitFilter(FilterData);
        }
    }, [AddProduct, EditProduct, DeleteProduct]);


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
        dispatch(listProduct({ ...ReqData }));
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
            dispatch(addProduct({ ...State }));
        } else if (!loading && ModalTitle === 'Edit') {
            dispatch(editProduct({ ...State }));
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
        dispatch(deleteProduct(State.id));
    }


    return (
        <div>
            <h1>Product</h1>

            <FilterProductTable
                Data={FilterData}
                handleOnChange={handleOnChangeFilter}
                handleSubmit={handleSubmitFilter}
                handleButtonClick={handleClearFilter}
            />

            <ProductCardList
                Data={ListProduct?.response}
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
                                <AddEditProductForm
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

export default ProductIndexCompo;
