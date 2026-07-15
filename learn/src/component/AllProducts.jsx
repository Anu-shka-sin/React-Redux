import React from 'react'
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
} from 'mdb-react-ui-kit';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const AllProducts = () => {
  const dispach = useDispatch();
  const data = useSelector((c) => c.AllCart.items);

  return (
    <div>
      <MDBContainer className="py-4">
        <MDBRow className="g-4">
          {data.map((item) => (
            <MDBCol size='md-4' key={item.id} className="d-flex">
              <MDBCard id='cardProduct' className="h-100 w-100 d-flex flex-column">
                <MDBCardImage
                  src={item.image}
                  position='top'
                  alt={item.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <MDBCardBody className="d-flex flex-column">
                  <MDBCardTitle id='title'>{item.title}</MDBCardTitle>
                  <MDBCardText className="flex-grow-1" id='description'>{item.description}</MDBCardText>
                  <MDBCardTitle id='price'>₹{item.price}</MDBCardTitle>
                  <button
                    id='addtocart'
                    className="mt-auto w-100 w-md-auto align-self-md-start"
                    onClick={() => dispach(addToCart(item))}
                  >
                    Add to Cart
                  </button>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          ))}
        </MDBRow>
      </MDBContainer>
    </div>
  );
};

export default AllProducts;