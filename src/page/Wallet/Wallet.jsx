




import React, { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CopyIcon, ReloadIcon, UpdateIcon } from "@radix-ui/react-icons";
import { WalletIcon, ShuffleIcon, UploadIcon } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import TopupForm from './TopupForm';
import WithdrawalFrom from './WithdrawalFrom';
import TransferFrom from './TransferFrom';
import { useDispatch, useSelector } from 'react-redux';
import { depositMoney, getUserWallet, getWalletTransaction } from '../Auth/State/Wallet/Action';
import { useLocation, useNavigate } from 'react-router-dom';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Wallet = () => {
  const dispatch = useDispatch();
  const query = useQuery();
  const navigate = useNavigate();
  const orderId = query.get("order_id");
  const paymentId = query.get("payment_id");

  const { userWallet, transactions } = useSelector(state => state.wallet || { userWallet: null, transactions: [] });

  useEffect(() => {
    if (orderId && paymentId) {
      const updateBalance = async () => {
        const jwt = localStorage.getItem("jwt");
        const amount = localStorage.getItem("pending_amount");
        await dispatch(depositMoney({ jwt, orderId, paymentId, amount }));
        dispatch(getUserWallet(jwt)); 
        localStorage.removeItem("pending_amount");
        navigate("/wallet");
      };
      updateBalance();
    }
  }, [orderId, paymentId, dispatch, navigate]);

  useEffect(() => {
    handleFeatchUserWallet();
    handleFectchWalletTransactions();
  }, []);

  const handleFeatchUserWallet = () => {
    dispatch(getUserWallet(localStorage.getItem("jwt")));
  };

  const handleFectchWalletTransactions = () => {
    dispatch(getWalletTransaction({ jwt: localStorage.getItem("jwt") }));
  };

  return (
    <div className="flex flex-col items-center">
      <div className="pt-10 w-full lg:w-[60%]">
        <Card className="bg-[#1a1a1a] border-gray-800 text-white">
          <CardHeader className="pb-9">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-5">
                <WalletIcon size={30} className="text-gray-400" />
                <div>
                  <CardTitle className="text-2xl">My Wallet</CardTitle>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-400 text-sm">{userWallet?.id || "No ID"}</p>
                    <CopyIcon size={12} className="cursor-pointer text-gray-400 hover:text-white" />
                  </div>
                </div>
              </div>
              <ReloadIcon onClick={handleFeatchUserWallet} className="w-6 h-6 cursor-pointer text-gray-400 hover:text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <span className="text-2xl font-semibold">$</span>
              <span className="text-5xl font-bold ml-2">{userWallet?.balance || 0}</span>
            </div>
            <div className="flex gap-5 mt-10">
              <Dialog>
                <DialogTrigger className="flex-1 bg-white text-black py-2 rounded-md flex items-center justify-center gap-2">
                  <UploadIcon size={18} /> <span>Add Money</span>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Top Up Wallet</DialogTitle></DialogHeader>
                  <TopupForm />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger className="flex-1 bg-white text-black py-2 rounded-md flex items-center justify-center gap-2">
                  <UploadIcon size={18} /> <span>Withdrawal</span>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Request Withdrawal</DialogTitle></DialogHeader>
                  <WithdrawalFrom />
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger className="flex-1 bg-white text-black py-2 rounded-md flex items-center justify-center gap-2">
                  <ShuffleIcon size={18} /> <span>Transfer</span>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Transfer Money</DialogTitle></DialogHeader>
                  <TransferFrom />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-5">
            <h2 className="text-2xl font-bold text-white">History</h2>
            <UpdateIcon className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {transactions?.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-4 border border-gray-800 rounded-lg bg-[#0b0b0b]">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-900 rounded-full">
                    <ShuffleIcon className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.purpose || "Transaction"}</p>
                    <p className="text-gray-500 text-sm">{item.date}</p>
                  </div>
                </div>
                <p className="text-green-500 font-bold">${item.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;