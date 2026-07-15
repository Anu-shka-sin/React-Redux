import React from 'react';
import {
  MDBContainer,
  MDBNavbar,
  MDBNavbarBrand,
  MDBBtn,
  MDBInputGroup
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <MDBNavbar light bgColor='light' id='navbar'>
      <MDBContainer fluid className='d-flex align-items-center justify-content-between flex-nowrap'>
        <MDBNavbarBrand>
          <span id='myFoodlogo' >Foodify</span>
        </MDBNavbarBrand>

        <Link to="/allProducts" id='allproduct'> <span className='allbutton'>All Products</span></Link>

        <MDBInputGroup tag="form" className='d-flex w-auto'>
          <input
            className='form-control'
            placeholder="Search food"
            aria-label="Search"
            type='Search'
            id='searchfood'
          />
          <MDBBtn outline id='search'>Search</MDBBtn>
        </MDBInputGroup>

        <Link to="/cart" id='cart'><span className='allbutton' ><i className="fa-solid fa-cart-shopping" ></i></span></Link>
      </MDBContainer>
    </MDBNavbar>
  );
}