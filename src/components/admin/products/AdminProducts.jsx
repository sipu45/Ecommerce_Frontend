import { MdAddShoppingCart } from "react-icons/md";

const AdminProducts = () => {

const products = [ { "description": "15 inch gaming laptop with RTX graphics and 16GB RAM", "discount": 10.0, "image": "http://localhost:8080/images/74a35d9c-378c-4caf-862c-0f3f012a169c.png", "price": 85000.0, "productId": 216, "productName": "Gaming Laptop Pro 15", "quantity": 15, "specialPrice": 76500.0 }, { "description": "Lightweight 14 inch ultrabook with all day battery life", "discount": 8.0, "image": "http://localhost:8080/images/933fbd89-b8db-4b85-8f2b-905b30ebda2a.png", "price": 65000.0, "productId": 217, "productName": "Ultrabook Slim 14", "quantity": 20, "specialPrice": 59800.0 }, { "description": "Business laptop with Intel i5 processor and 512GB SSD", "discount": 12.0, "image": "http://localhost:8080/images/2f4c3aeb-c532-4724-ad65-c1e79883c5ed.png", "price": 48000.0, "productId": 218, "productName": "Business Laptop 15.6", "quantity": 25, "specialPrice": 42240.0 }];
const pagination = {"pageNumber": 0, "pageSize": 20, "totalElements": 60, "totalPages": 3, "lastPage": false }


const emptyProduct = !products || products?.length === 0 ;

  return (
    <div>
      <div className='pt-6 pb-10 flex justify-end'>
         <button
          className='bg-custom-blue hover:bg-blue-800 text-white font-semibold py-2 px-4 flex items-center gap-2 rounded-md shadow-md transitions-color hover:text-slate-300 duration-75'
         >
          <MdAddShoppingCart  className='text-xl' />
          Add Product 
         </button>
      </div>
    </div>
  )
}

export default AdminProducts

