import { useSelector, useDispatch } from "react-redux";
import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import { useEffect } from "react";
import type { RootState } from "./store";
import { uiActions } from "./store/uiSlice";
import Notification from "./components/UI/Notification";

let isInitial = true;

function App() {
  const showCart = useSelector((state: RootState) => state.ui.cartIsVisible);
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const notification = useSelector((state: RootState) => state.ui.notification)

  useEffect(() => {
    const sendCartData = async () => {

      // Dispatching ShowNotification action
      dispatch(uiActions.showNotification({
        status: "pending",
        title: "Sending..",
        message: "Sending Cart Data!."
      }))

      const res = await fetch(
        "https://api-example-firebase.com/cart.json",
        {
          method: "PUT",
          body: JSON.stringify(cart),
        },
      );
      if(!res.ok){
        throw new Error("Sending Cart data Failed");
      }
      // const resData = await res.json();
      dispatch(uiActions.showNotification({
        status: "success",
        title: "Success!",
        message: "Sent Cart Data SuccessFully!."
      }))

    };
    if(isInitial){
      isInitial = false
      return;
    }
    sendCartData().catch(error => {
      dispatch(uiActions.showNotification({
        status: "error",
        title: "Error!",
        message: error
      }))
    });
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
