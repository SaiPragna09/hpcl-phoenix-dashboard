import { createContext, useContext, useState } from "react";

type Period = "daily" | "weekly" | "monthly";

interface ProductionContextType {
  selectedPeriod: Period;
  setSelectedPeriod: React.Dispatch<React.SetStateAction<Period>>;
}

const ProductionContext = createContext<ProductionContextType | null>(null);

export const ProductionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<Period>("daily");

  return (
    <ProductionContext.Provider
      value={{
        selectedPeriod,
        setSelectedPeriod,
      }}
    >
      {children}
    </ProductionContext.Provider>
  );
};

export const useProduction = () => {
  const context = useContext(ProductionContext);

  if (!context) {
    throw new Error(
      "useProduction must be used inside ProductionProvider"
    );
  }

  return context;
};