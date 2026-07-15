import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardHeader,
  MDBCardImage,
  MDBCol,
  MDBContainer,
  MDBIcon,
  MDBInput,
  MDBListGroup,
  MDBListGroupItem,
  MDBRipple,
  MDBRow,
  MDBTooltip,
  MDBTypography,
} from "mdb-react-ui-kit";
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../features/cartSlice';

const Cartpage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.AllCart.cart);
  const totalQuantity = useSelector((state) => state.AllCart.totalQuantity);
  const totalAmount = useSelector((state) => state.AllCart.totalAmount);

  return (
    <div>
      <section className="h-100 gradient-custom">
        <MDBContainer className="py-5 h-100" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
          <MDBRow className="justify-content-center my-4">
            <MDBCol md="8">
              <MDBCard className="mb-4">
                <MDBCardHeader className="py-3">
                  <MDBTypography tag="h5" className="mb-0">
                    Cart - {cart.length} items
                  </MDBTypography>
                </MDBCardHeader>

                {cart.length === 0 && (
                  <MDBCardBody>
                    <p className="mb-0">Your cart is empty.</p>
                  </MDBCardBody>
                )}

                {cart.map((item) => (
                  <MDBCardBody key={item.id} style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                    <MDBRow>
                      <MDBCol lg="3" md="12" className="mb-4 mb-lg-0">
                        <MDBRipple rippleTag="div" rippleColor="light"
                          className="bg-image rounded hover-zoom hover-overlay">
                          <img src={item.image} className="w-100" alt={item.title} />
                          <a href="#!">
                            <div className="mask" style={{ backgroundColor: "rgba(251, 251, 251, 0.2)" }}>
                            </div>
                          </a>
                        </MDBRipple>
                      </MDBCol>

                      <MDBCol lg="5" md="6" className="mb-4 mb-lg-0" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                        <p><strong>{item.title}</strong></p>
                        <p>{item.description}</p>

                        <MDBTooltip wrapperProps={{ size: "sm" }} wrapperClass="me-1 mb-2"
                          title="Remove item" style={{ backgroundColor: "red" }}>
                          <MDBIcon
                            fas
                            icon="trash"
                            onClick={() => dispatch(removeFromCart(item))}
                            style={{ cursor: 'pointer'}}
                          />
                        </MDBTooltip>
                      </MDBCol>

                      <MDBCol lg="4" md="6" className="mb-4 mb-lg-0">
                        <div className="d-flex mb-4" style={{ maxWidth: "300px" }}>
                          <MDBBtn className="px-3 me-2" onClick={() => dispatch(decreaseQuantity(item))} style={{ backgroundColor: "orange" }}>
                            <MDBIcon fas icon="minus" />
                          </MDBBtn>

                          <MDBInput value={item.quantity} min={1} type="number" label="Quantity" readOnly />

                          <MDBBtn className="px-3 ms-2" onClick={() => dispatch(increaseQuantity(item))} style={{ backgroundColor: "orange" }}>
                            <MDBIcon fas icon="plus" />
                          </MDBBtn>
                        </div>

                        <p className="text-start text-md-center">
                          <strong>₹{item.price}</strong>
                        </p>
                      </MDBCol>
                    </MDBRow>
                    <hr className="my-4" />
                  </MDBCardBody>
                ))}
              </MDBCard>

              <MDBCard className="mb-4" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                <MDBCardBody>
                  <p><strong>Expected shipping delivery</strong></p>
                  <p className="mb-0">12.10.2020 - 14.10.2020</p>
                </MDBCardBody>
              </MDBCard>

              <MDBCard className="mb-4 mb-lg-0" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
                <MDBCardBody>
                  <p><strong>We accept</strong></p>
                  <MDBCardImage className="me-2" width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/visa.svg"
                    alt="Visa" />
                  <MDBCardImage className="me-2" width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/amex.svg"
                    alt="American Express" />
                  <MDBCardImage className="me-2" width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce-gateway-stripe/assets/images/mastercard.svg"
                    alt="Mastercard" />
                  <MDBCardImage className="me-2" width="45px"
                    src="https://mdbcdn.b-cdn.net/wp-content/plugins/woocommerce/includes/gateways/paypal/assets/images/paypal.png"
                    alt="PayPal acceptance mark" />
                </MDBCardBody>
              </MDBCard>
            </MDBCol>

            <MDBCol md="4"style={{ fontFamily: "'Times New Roman', Times, serif" }}>
              <MDBCard className="mb-4">
                <MDBCardHeader>
                  <MDBTypography tag="h5" className="mb-0">Summary</MDBTypography>
                </MDBCardHeader>
                <MDBCardBody>
                  <MDBListGroup flush>
                    <MDBListGroupItem
                      className="d-flex justify-content-between align-items-center border-0 px-0 pb-0">
                      Total Quantity
                      <span>{totalQuantity}</span>
                    </MDBListGroupItem>

                    <MDBListGroupItem
                      className="d-flex justify-content-between align-items-center border-0 px-0 mb-3">
                      <div><strong>Total amount</strong></div>
                      <span><strong>₹{totalAmount}</strong></span>
                    </MDBListGroupItem>
                  </MDBListGroup>

                  <MDBBtn block size="lg" style={{ backgroundColor: "orange",fontFamily: "'Times New Roman', Times, serif" }}>
                    Go to checkout
                  </MDBBtn>
                </MDBCardBody>
              </MDBCard>
            </MDBCol>
          </MDBRow>
        </MDBContainer>
      </section>
    </div>
  )
}

export default Cartpage