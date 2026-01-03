import { createContext, useContext, useEffect, useState } from "react";
import type{ ExchangeRateState } from "../types/exchange";

interface ExchangeRateContextType extends ExchangeRateState {
  refreshRate: () => void;
}

const ExchangeRateContext = createContext<ExchangeRateContextType | undefined>(
  undefined
);

export const ExchangeRateProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, setState] = useState<ExchangeRateState>({
    rate: 0,
    lastUpdated: "",
    loading: false,
    error: null,
  });

  const fetchRate = async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const res = await fetch(import.meta.env.VITE_EXCHANGE_API_URL);
      const data = await res.json();

      if (!data?.rates?.INR) {
        throw new Error("Invalid exchange data");
      }

      setState({
        rate: data.rates.INR,
        lastUpdated: new Date().toLocaleTimeString(),
        loading: false,
        error: null,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to fetch exchange rate",
      }));
    }
  };

  useEffect(() => {
    fetchRate();
  }, []);

  return (
    <ExchangeRateContext.Provider
      value={{ ...state, refreshRate: fetchRate }}
    >
      {children}
    </ExchangeRateContext.Provider>
  );
};

export const useExchangeRate = () => {
  const context = useContext(ExchangeRateContext);
  if (!context) {
    throw new Error(
      "useExchangeRate must be used inside ExchangeRateProvider"
    );
  }
  return context;
};
