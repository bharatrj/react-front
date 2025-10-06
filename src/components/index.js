/**
 * App.js Layout Start Here
 */
import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Menu from './App';
import Ecommerce from 'Component/ecommerce';
import Product from 'Component/ecommerce/product';
import Public from 'Component/public';
import User from 'Component/public/user';

const App = () => {

	return (
		<React.Fragment>
			<div className='p-3'>
				<Routes>
					<Route path="/" element={<Menu />} />

					<Route path="/ecommerce.html" element={<Ecommerce />} />
					<Route path="/user.html" element={<User />} />
					<Route path="/public.html" element={<Public />} />
					<Route path="/product.html" element={<Product />} />

					{/** route to handle every first_level_path=/xyz */}
					<Route path={window.location.pathname} element={<Menu />} />
				</Routes>
			</div>
		</React.Fragment>
	);
}

export default App;
