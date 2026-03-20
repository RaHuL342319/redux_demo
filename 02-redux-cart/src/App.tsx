import { useDispatch, useSelector } from "react-redux";
import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import { useEffect } from "react";
import type { RootState } from "./store";
import Notification from "./components/UI/Notification";
import { fetchCartData, sendCartData } from "./store/cartSlice";

let isInitial = true;

function App() {
  const showCart = useSelector((state: RootState) => state.ui.cartIsVisible);
  const cart = useSelector((state: RootState) => state.cart);
  const notification = useSelector((state: RootState) => state.ui.notification)
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCartData())
  }, [dispatch])

  useEffect(() => {

    if(isInitial){
      isInitial = false
      return;
    }
    // Dispatching the action to action creator
    if(cart.changed){
      dispatch(sendCartData(cart));
    }

  }, [cart, dispatch]);


  return (
   <>
   {notification && <Notification status={notification.status} title={notification.title} message={notification.message}/>}
    <Layout>
      {showCart && <Cart />}
      <Products />
    </Layout>
   </>
  );
}

export default App;
