import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_COMPANY,
  INITIAL_CARDS,
  INITIAL_VEHICLES,
  INITIAL_TRANSACTIONS,
  INITIAL_DRIVER_EXPENSES,
  INITIAL_FASTAG_DATA,
  INITIAL_POLICIES,
  CORRIDOR_ROUTES,
} from '../data/mockFleetData';

const FleetContext = createContext(null);

export const FleetProvider = ({ children }) => {
  const [company, setCompany] = useState(INITIAL_COMPANY);
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [selectedCardId, setSelectedCardId] = useState(INITIAL_CARDS[0].id);
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [driverExpenses, setDriverExpenses] = useState(INITIAL_DRIVER_EXPENSES);
  const [fastagData, setFastagData] = useState(INITIAL_FASTAG_DATA);
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Modals & Drawers state
  const [isIssueCardModalOpen, setIsIssueCardModalOpen] = useState(false);
  const [isLoadFundsModalOpen, setIsLoadFundsModalOpen] = useState(false);
  const [isVehicleDrawerOpen, setIsVehicleDrawerOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState(null);
  const [targetCardForTopUp, setTargetCardForTopUp] = useState(null);

  // Search & Global filter
  const [globalSearch, setGlobalSearch] = useState('');

  // Initial Telemetry Boot Screen
  const [isTelemetryBooting, setIsTelemetryBooting] = useState(true);
  const triggerTelemetryBoot = () => {
    setIsTelemetryBooting(true);
  };

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = (title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Selected Card helper
  const selectedCard = cards.find((c) => c.id === selectedCardId) || cards[0];
  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || null;

  // 1. Toggle Freeze / Unfreeze Card
  const toggleFreezeCard = (cardId) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          const nextStatus = c.status === 'ACTIVE' ? 'FROZEN' : 'ACTIVE';
          addToast(
            nextStatus === 'FROZEN' ? 'Card Frozen' : 'Card Unfrozen',
            `Zaggle Fleet Card (${c.maskedNumber}) assigned to ${c.cardHolder} is now ${nextStatus}.`,
            nextStatus === 'FROZEN' ? 'warning' : 'success'
          );
          return { ...c, status: nextStatus };
        }
        return c;
      })
    );
  };

  // 2. Update Card Spending Limits
  const updateCardLimits = (cardId, dailyLimit, transactionLimit) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          addToast(
            'Spend Limits Updated',
            `Daily limit set to ₹${Number(dailyLimit).toLocaleString('en-IN')} & Per-Tx limit to ₹${Number(transactionLimit).toLocaleString('en-IN')}.`,
            'success'
          );
          return {
            ...c,
            dailyLimit: Number(dailyLimit),
            transactionLimit: Number(transactionLimit),
          };
        }
        return c;
      })
    );
  };

  // 3. Update Category Permissions
  const updateCategoryPermission = (cardId, categoryKey, isAllowed) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          const updatedCategories = {
            ...c.allowedCategories,
            [categoryKey]: isAllowed,
          };
          addToast(
            'Spend Category Updated',
            `${categoryKey.toUpperCase()} category is now ${isAllowed ? 'ENABLED' : 'BLOCKED'} on card ${c.maskedNumber}.`,
            'info'
          );
          return { ...c, allowedCategories: updatedCategories };
        }
        return c;
      })
    );
  };

  // 4. Toggle Geofence
  const toggleGeofence = (cardId) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          const nextState = !c.geoFenceEnabled;
          addToast(
            nextState ? 'Geofencing Activated' : 'Geofencing Disabled',
            `Route corridor lock ${nextState ? 'enforced' : 'released'} for ${c.vehiclePlate}.`,
            'info'
          );
          return { ...c, geoFenceEnabled: nextState };
        }
        return c;
      })
    );
  };

  // 5. Toggle MCC Lock
  const toggleMccLock = (cardId) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          const nextState = !c.mccLockEnabled;
          addToast(
            nextState ? 'MCC Whitelist Enforced' : 'MCC Lock Relaxed',
            `Merchant lock (Fuel & Authorized plazas only) ${nextState ? 'active' : 'disabled'}.`,
            'info'
          );
          return { ...c, mccLockEnabled: nextState };
        }
        return c;
      })
    );
  };

  // 6. Reset PIN
  const resetCardPin = (cardId, newPin) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          addToast('PIN Reset Successfully', `New 4-digit security PIN dispatched to driver phone.`, 'success');
          return { ...c, pin: newPin };
        }
        return c;
      })
    );
  };

  // 7. Issue New Card
  const issueNewCard = (newCardData) => {
    const rawNumber = `6071 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;
    const last4 = rawNumber.slice(-4);
    const newCard = {
      id: `zg-c-${Date.now().toString().slice(-4)}`,
      cardNumber: rawNumber,
      maskedNumber: `•••• •••• •••• ${last4}`,
      expiry: '09/29',
      cvv: String(Math.floor(100 + Math.random() * 900)),
      pin: '0000',
      cardHolder: newCardData.cardHolder || 'New Driver',
      driverPhone: newCardData.driverPhone || '+91 98000 00000',
      vehiclePlate: newCardData.vehiclePlate || 'MH 02 AB 1234',
      vehicleModel: newCardData.vehicleModel || 'Commercial Hauler',
      cardType: newCardData.cardType || 'FUEL',
      subType: newCardData.subType || 'Zaggle Commercial Fleet Card',
      status: 'ACTIVE',
      virtualOrPhysical: newCardData.virtualOrPhysical || 'VIRTUAL',
      balance: Number(newCardData.initialLoad || 15000),
      dailyLimit: Number(newCardData.dailyLimit || 20000),
      spentToday: 0,
      transactionLimit: Number(newCardData.transactionLimit || 15000),
      allowedCategories: {
        fuel: true,
        tolls: newCardData.cardType === 'FASTAG',
        food: newCardData.cardType === 'EXPENSE',
        maintenance: false,
        cashWithdrawal: false,
      },
      geoFenceEnabled: true,
      mccLockEnabled: true,
      colorScheme: newCardData.cardType === 'FASTAG' 
        ? 'from-emerald-600 via-teal-700 to-slate-900'
        : newCardData.cardType === 'EXPENSE'
        ? 'from-purple-600 via-indigo-800 to-slate-950'
        : 'from-blue-600 via-indigo-700 to-slate-900',
      network: 'RuPay Commercial',
      lastUsed: 'Just activated, awaiting first swipe',
    };

    setCards([newCard, ...cards]);
    setSelectedCardId(newCard.id);

    // Also record an initial funding transaction if balance > 0
    if (newCard.balance > 0) {
      const fundTxn = {
        id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: 'Just now',
        cardId: newCard.id,
        cardMasked: newCard.maskedNumber,
        driverName: newCard.cardHolder,
        vehiclePlate: newCard.vehiclePlate,
        merchantName: 'Zaggle Corporate Credit Topup',
        category: 'CARD_LOAD',
        subCategory: 'Initial Allocation to new fleet card',
        amount: newCard.balance,
        status: 'SUCCESS',
        gstInvoiceNo: `ZAG-LOAD-${Date.now().toString().slice(-6)}`,
        itcEligible: false,
        location: 'Corporate Portal',
        referenceId: `ZG-ALLO-${Math.floor(100000 + Math.random() * 900000)}`,
      };
      setTransactions([fundTxn, ...transactions]);
    }

    addToast(
      'New Card Issued Successfully!',
      `Card ending in ${last4} issued for ${newCard.cardHolder} (${newCard.vehiclePlate}).`,
      'success'
    );
    setIsIssueCardModalOpen(false);
  };

  // 8. Load Funds / Recharge Card
  const loadFunds = (cardId, amount, paymentMethod = 'Corporate Net Banking') => {
    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) return;

    let targetName = '';
    let targetMasked = '';
    let targetPlate = '';

    if (cardId === 'fastag-pool') {
      setFastagData((prev) => ({
        ...prev,
        totalPooledBalance: prev.totalPooledBalance + numAmount,
      }));
      targetName = 'FASTag National Toll Wallet';
      targetMasked = 'FASTAG-POOL';
      targetPlate = 'All 138 Tags';
    } else {
      setCards((prev) =>
        prev.map((c) => {
          if (c.id === cardId) {
            targetName = c.cardHolder;
            targetMasked = c.maskedNumber;
            targetPlate = c.vehiclePlate;
            return { ...c, balance: c.balance + numAmount };
          }
          return c;
        })
      );
    }

    // Add transaction record
    const loadTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: 'Just now',
      cardId: cardId,
      cardMasked: targetMasked || '•••• 0000',
      driverName: targetName,
      vehiclePlate: targetPlate,
      merchantName: `Zaggle Instant Top-up (${paymentMethod})`,
      category: 'CARD_LOAD',
      subCategory: 'Balance credit approved by Finance Admin',
      amount: numAmount,
      status: 'SUCCESS',
      gstInvoiceNo: `ZAG-LOAD-${Date.now().toString().slice(-6)}`,
      itcEligible: false,
      location: 'Zaggle Fleet Treasury',
      referenceId: `ZG-RECH-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    setTransactions([loadTxn, ...transactions]);

    addToast(
      'Funds Loaded Successfully',
      `₹${numAmount.toLocaleString('en-IN')} credited to ${targetName} via ${paymentMethod}.`,
      'success'
    );
    setIsLoadFundsModalOpen(false);
  };

  // 9. Approve Driver Expense
  const approveExpense = (expenseId) => {
    setDriverExpenses((prev) =>
      prev.map((item) => {
        if (item.id === expenseId) {
          // credit to the driver's linked card
          const linkedCard = cards.find((c) => c.vehiclePlate === item.vehiclePlate) || cards[0];
          setCards((prevCards) =>
            prevCards.map((c) => {
              if (c.id === linkedCard.id) {
                return { ...c, balance: c.balance + item.amount };
              }
              return c;
            })
          );

          // Add transaction
          const reimbTxn = {
            id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
            timestamp: 'Just now',
            cardId: linkedCard.id,
            cardMasked: linkedCard.maskedNumber,
            driverName: item.driverName,
            vehiclePlate: item.vehiclePlate,
            merchantName: `Driver Reimbursement: ${item.category}`,
            category: 'EXPENSE_REIMBURSEMENT',
            subCategory: `Approved claim ${item.id}`,
            amount: item.amount,
            status: 'SUCCESS',
            gstInvoiceNo: 'TAX-CLAIM-RECON',
            itcEligible: true,
            location: item.tripCode,
            referenceId: `ZG-REIMB-${expenseId}`,
          };
          setTransactions([reimbTxn, ...transactions]);

          addToast(
            'Expense Claim Approved',
            `₹${item.amount.toLocaleString('en-IN')} approved for ${item.driverName}. Reimbursed to Zaggle card.`,
            'success'
          );
          return {
            ...item,
            status: 'APPROVED',
            approvedAt: 'Just now',
            approvedBy: 'Fleet Manager (You)',
          };
        }
        return item;
      })
    );
  };

  // 10. Reject Driver Expense
  const rejectExpense = (expenseId, reason = 'Invoice validation failed') => {
    setDriverExpenses((prev) =>
      prev.map((item) => {
        if (item.id === expenseId) {
          addToast(
            'Expense Rejected',
            `Claim ${expenseId} for ${item.driverName} rejected: ${reason}`,
            'warning'
          );
          return {
            ...item,
            status: 'REJECTED',
            rejectedReason: reason,
          };
        }
        return item;
      })
    );
  };

  // 11. Add New Vehicle
  const addVehicle = (vehicleData) => {
    const newVehicle = {
      id: `v-${Date.now().toString().slice(-4)}`,
      plateNumber: vehicleData.plateNumber,
      model: vehicleData.model || 'Heavy Freight Carrier',
      category: vehicleData.category || 'HEAVY_TRUCK',
      driverName: vehicleData.driverName || 'Unassigned',
      driverPhone: vehicleData.driverPhone || '+91 90000 00000',
      status: 'IDLE',
      origin: vehicleData.origin || 'Main Depot',
      destination: vehicleData.destination || 'Hub Depot',
      currentLocation: 'Depot Yard',
      routeCode: 'LOCAL-DEPOT',
      progressPercent: 0,
      speedKmH: 0,
      fuelLevelPercent: 100,
      fuelTankCapacityL: Number(vehicleData.fuelTankCapacityL || 350),
      odometerKm: Number(vehicleData.odometerKm || 10000),
      avgMileageKmPerL: 4.0,
      linkedCardId: vehicleData.linkedCardId || cards[0].id,
      fastagTagId: `607417-${Date.now().toString().slice(-4)}-${vehicleData.plateNumber.replace(/\s+/g, '')}`,
      lastServiceDate: '2026-09-01',
      nextServiceDueKm: Number(vehicleData.odometerKm || 10000) + 10000,
      insuranceValidUntil: '2027-09-01',
      pucValidUntil: '2027-03-01',
    };

    setVehicles([newVehicle, ...vehicles]);
    addToast('Vehicle Added', `Vehicle ${newVehicle.plateNumber} added to active fleet inventory.`, 'success');
  };

  // Computed metrics
  const totalFleetSpend = transactions
    .filter((t) => t.status === 'SUCCESS' && t.category !== 'CARD_LOAD' && t.category !== 'EXPENSE_REIMBURSEMENT')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalFuelSpend = transactions
    .filter((t) => t.status === 'SUCCESS' && t.category === 'FUEL')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalTollSpend = transactions
    .filter((t) => t.status === 'SUCCESS' && t.category === 'TOLL')
    .reduce((acc, t) => acc + t.amount, 0);

  const activeCardsCount = cards.filter((c) => c.status === 'ACTIVE').length;
  const frozenCardsCount = cards.filter((c) => c.status === 'FROZEN').length;
  const pendingApprovalsCount = driverExpenses.filter((e) => e.status === 'PENDING').length;
  const inTransitVehiclesCount = vehicles.filter((v) => v.status === 'IN_TRANSIT').length;

  return (
    <FleetContext.Provider
      value={{
        company,
        cards,
        selectedCardId,
        setSelectedCardId,
        selectedCard,
        toggleFreezeCard,
        updateCardLimits,
        updateCategoryPermission,
        toggleGeofence,
        toggleMccLock,
        resetCardPin,
        issueNewCard,
        loadFunds,
        vehicles,
        selectedVehicleId,
        setSelectedVehicleId,
        selectedVehicle,
        addVehicle,
        transactions,
        driverExpenses,
        approveExpense,
        rejectExpense,
        fastagData,
        policies,
        corridorRoutes: CORRIDOR_ROUTES,
        activeTab,
        setActiveTab,
        // Modals
        isIssueCardModalOpen,
        setIsIssueCardModalOpen,
        isLoadFundsModalOpen,
        setIsLoadFundsModalOpen,
        isVehicleDrawerOpen,
        setIsVehicleDrawerOpen,
        isReceiptModalOpen,
        setIsReceiptModalOpen,
        activeReceipt,
        setActiveReceipt,
        targetCardForTopUp,
        setTargetCardForTopUp,
        // Toasts
        toasts,
        addToast,
        removeToast,
        // Telemetry Boot Loading
        isTelemetryBooting,
        setIsTelemetryBooting,
        triggerTelemetryBoot,
        // Search
        globalSearch,
        setGlobalSearch,
        // Aggregates
        totalFleetSpend,
        totalFuelSpend,
        totalTollSpend,
        activeCardsCount,
        frozenCardsCount,
        pendingApprovalsCount,
        inTransitVehiclesCount,
      }}
    >
      {children}
    </FleetContext.Provider>
  );
};

export const useFleet = () => {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleet must be used within a FleetProvider');
  }
  return context;
};
