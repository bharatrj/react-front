import React from "react";
import { Link } from 'react-router-dom';

const PublicHome = () => {

    return (
        <React.Fragment>
            <div className="row p-3">
                <Link className="col-xxl-3 col-xl-4 col-lg-6 col-md-12 col-sm-12 col-12" to="/ecommerce.html">
                    <h3 style={{ border: '1px solid black', padding: '1rem', borderRadius: '1rem', textAlign: "center" }}>
                        ecommerce menu
                    </h3>
                </Link>
                <Link className="col-xxl-3 col-xl-4 col-lg-6 col-md-12 col-sm-12 col-12" to="/public.html">
                    <h3 style={{ border: '1px solid black', padding: '1rem', borderRadius: '1rem', textAlign: "center" }}>
                        public menu
                    </h3>
                </Link>
            </div>
        </React.Fragment>
    )
}

export default PublicHome;
