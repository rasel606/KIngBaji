import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { useModal } from '../Component/ModelContext';
import { useAuth } from '../Component/AuthContext';
import { GatWaySystem } from '../Component/Axios-API-Service/AxiosAPIService';

const PaymentContext = createContext();

export const usePayNow = () => useContext(PaymentContext);

const PaymenyContextProvider = ({ children }) => {
  const { openModal, closeModal } = useModal();
  const [paymentMethods, setpaymentMethods] = useState([]);
  const [showAmountLimit, setShowAmountLimit] = useState(false);

  const {
    isAuthenticated,
    userDeatils,

    token
  } = useAuth();

  const userId = userDeatils?.userId || "";

  const data = {
    userId: userId,
  };


  const [paymentMethodDeglaration, setpaymentMethodsdeglaration] = useState(paymentMethods[0]);

  useEffect(() => {
    setpaymentMethodsdeglaration(paymentMethods[0])
  }, [paymentMethods]);
 
    // Fetch gateway list from backend on component mount
    const fetchGateways = async () => {
      if(!isAuthenticated) return null

      try {
        if (isAuthenticated) {
          const response = await GatWaySystem(data);
          setpaymentMethods(response?.data?.paymentMethods);
          if (response?.data.paymentMethods?.length > 0) {
            setLoading(false);
          }
        }
      } catch (error) {
        console.error("Error fetching gateways:", error);
      }
    };


 useEffect(() => {

    fetchGateways();

  }, [isAuthenticated, token]);


const [selectedOption, setSelectedOption] = useState();
  const [Payment, setPayment] = useState(paymentMethods[0])
  const [newAmount, setNewAmountPay] = useState(0);
  const [gateway_name, setGateway_name] = useState([]);
  const [gateway_Number, setGateway_Number] = useState(null);
  const [payment_type, setPayment_type] = useState("");
  const [loading, setLoading] = useState(true)

  const paymentValue = useMemo(() => ({
    gateway_name,
    gateway_Number,
    payment_type,
    newAmount,
    Payment,
    showAmountLimit,
    setShowAmountLimit,
    setNewAmountPay,
    setGateway_name,
    setGateway_Number,
    setPayment_type,
    setPayment,
    selectedOption, setSelectedOption
  }), [gateway_name, gateway_Number, payment_type, newAmount, Payment, showAmountLimit, selectedOption]);

  return (
    <PaymentContext.Provider value={paymentValue}>
      {children}
    </PaymentContext.Provider>
  );
}

export default PaymenyContextProvider;
