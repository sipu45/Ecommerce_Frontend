import FormControl from "@mui/material/FormControl"
import InputLabel from "@mui/material/InputLabel"
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select"

const ORDER_STATUES =[
    "Pending",
    "Processing",
    "Shiped",
    "Delivered",
    "Cancelled",
    "Accepted",
];

const UpdateOrderForm = ({setOpen , selectedId , selectedItem , loader}) => {
  return (
    <div className = 'py-5 relative h-full'>
        <form className="space-y-4">
            <FormControl>
                <InputLabel>Order Status</InputLabel>
                <Select 
                    labelId="order-status-label"
                    label='Order Status'
                    value={""}
                    onChange={(e)=>{

                    }}>
                        
                        {
                            ORDER_STATUES.map((status) =>{
                                <MenuItem >
                                </MenuItem>
                            })
                        }

                </Select>
            </FormControl>
        </form>
    </div>
  )
}

export default UpdateOrderForm;
