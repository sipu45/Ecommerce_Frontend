import { FaTachometerAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const Sidebar = ({isProfileLayout = false}) => {
    const pathName = useLocation().pathname;
    const {user} = useSelector((state) => state.auth);


  return (
    <div className='flex grow flex-col gap-y-7 overflow-y-auto bg-custom-gradient px-6 pb-4 '>
      <div className='flex h-16 shrink-0 gap-x-3 pt-2 '>
            <FaTachometerAlt className='h-8 w-8 text-indigo-500' />
            <h1 className='text-white text-xl font-bold'>
                Admin Panel
            </h1>
      </div>

      <nav>
        
      </nav>
    </div>
  )
}

export default Sidebar

