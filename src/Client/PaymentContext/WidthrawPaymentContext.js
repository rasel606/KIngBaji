import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { useModal } from '../Component/ModelContext';
import { useAuth } from '../Component/AuthContext';
import { GatWaySystemWidthrow } from '../Component/Axios-API-Service/AxiosAPIService';

const WidthrawContext = createContext();

export const useWidthrowNow = () => useContext(WidthrawContext);

const WidthrawPaymentContext = ({ children }) => {
  const { openModal, closeModal } = useModal();
  const [paymentMethods, setpaymentMethods] = useState([]);

  const {
    isAuthenticated,
    userDeatils,
    token
  } = useAuth();

  const userId = userDeatils?.userId || "";

  const data = {
    userId: userId
  };

  const [paymentMethodDeglaration, setpaymentMethodsdeglaration] = useState(paymentMethods[0]);
  const [showEligibilityCheck, setShowEligibilityCheck] = useState(false);
  useEffect(() => {
    setpaymentMethodsdeglaration(paymentMethods[0]);
  }, [paymentMethods]);

  const [showAmountLimitw, setShowAmountLimitw] = useState(false);
  const [Payment, setPayment] = useState(paymentMethods[0]);
  const [newWidthrowAmount, setNewWidthrowAmountPay] = useState(0);
  const [gateway_name, setGateway_name] = useState([]);
  const [gateway_Number, setGateway_Number] = useState(null);
  const [payment_type, setPayment_type] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch withdrawal gateway list from backend
  useEffect(() => {
    const fetchGateways = async () => {
      if (!isAuthenticated) return;
      try {
        const response = await GatWaySystemWidthrow(data);
        setpaymentMethods(response?.data?.paymentMethods);
        if (response.data.paymentMethods.length > 0) {
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching gateways:", error);
      }
    };
    fetchGateways();
  }, [isAuthenticated, token]);

  const withdrawValue = useMemo(() => ({
    paymentMethods, setpaymentMethods,
    gateway_name,
    gateway_Number,
    payment_type,
    newWidthrowAmount,
    setNewWidthrowAmountPay,
    setGateway_name,
    setGateway_Number,
    setPayment_type,
    Payment, setPayment,
    showEligibilityCheck, setShowEligibilityCheck,
    showAmountLimitw, setShowAmountLimitw
  }), [paymentMethods, gateway_name, gateway_Number, payment_type, newWidthrowAmount,
    Payment, showEligibilityCheck, showAmountLimitw]);

  return (
    <WidthrawContext.Provider value={withdrawValue}>
      {children}
    </WidthrawContext.Provider>
  );
}

export default WidthrawPaymentContext;
