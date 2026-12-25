import { Button } from "@mui/material";
import FormControl from "@mui/material/FormControl"
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select"
import { useState } from "react";
import Spinners from "../../shared/Spinners";
import { useDispatch } from "react-redux";
import { updateOrderStatusFromDashboard } from "../../../store/actions";
import toast from "react-hot-toast";

const ORDER_STATUSES =[
    "Pending",
    "Processing",
    "Shiped",
    "Delivered",
    "Cancelled",
    "Accepted",
];

const UpdateOrderForm = ({setOpen , selectedId , selectedItem , loader , setLoader}) => {
    const [orderStatus , setOrderStatus ] = useState(selectedItem?.status || "Accepted");
    const [error , setError ] = useState();
    const dispatch = useDispatch();

    const updateOrderStatus = (e) => {
        e.preventDefault();
        if(!orderStatus){
            setError("Order status is reuired");
            return;
        }
        dispatch(updateOrderStatusFromDashboard(
            selectedId,
            orderStatus,
            toast,
            setLoader
        ));

    }


  return (
    <div className = 'py-5 relative h-full'>
        <form className="space-y-4" onSubmit={updateOrderStatus}>
            <FormControl fullWidth variant="outlined">
                <InputLabel>Order Status</InputLabel>
                <Select 
                    labelId="order-status-label"
                    label='Order Status'
                    value={orderStatus}
                    onChange={(e)=>{
                        setOrderStatus(e.target.value);
                        setError("");
                    }}>
                        
                        {
                            ORDER_STATUSES.map((status) => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            ))
                        }

                </Select>

                {error && <FormHelperText>{error}</FormHelperText>}
            </FormControl>

                <div className="flex w-full justify-between items-center absolute bottom-14">
                    <Button disabled={loader}
                            onClick={() => {setOpen(false)}}
                            variant = 'outlined'
                            className="text-white py-2.5 px-4 text-sm font-semibold">
                        Cancel
                    </Button>

                    <Button
                        disabled={loader}
                        type='submit'
                        variant="contained"
                        color="primary"
                        className='bg-custom-blue text-white py-2.5 px-4 text-sm font-semibold'>
                         {loader ? (
                            <div className="flex gap-2 items-center">
                                <Spinners /> Loading...
                            </div>
                         ): (
                            "Update"
                         )}
                    </Button>
                </div>
        </form>
    </div>
  )
}

export default UpdateOrderForm;
