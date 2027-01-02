import { MdAddShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";
import Loader from "../../shared/Loader";
import { FaBoxOpen } from 'react-icons/fa';
import { adminProductTableColumn } from "../../helper/TableColumn";
import { useState } from "react";
import { DataGrid } from '@mui/x-data-grid'
import { useDashboardProductFilter } from "../../../hooks/useProductFilter";


const AdminProducts = () => {

// const products = [ { "description": "15 inch gaming laptop with RTX graphics and 16GB RAM", "discount": 10.0, "image": "http://localhost:8080/images/74a35d9c-378c-4caf-862c-0f3f012a169c.png", "price": 85000.0, "productId": 216, "productName": "Gaming Laptop Pro 15", "quantity": 15, "specialPrice": 76500.0 }, { "description": "Lightweight 14 inch ultrabook with all day battery life", "discount": 8.0, "image": "http://localhost:8080/images/933fbd89-b8db-4b85-8f2b-905b30ebda2a.png", "price": 65000.0, "productId": 217, "productName": "Ultrabook Slim 14", "quantity": 20, "specialPrice": 59800.0 }, { "description": "Business laptop with Intel i5 processor and 512GB SSD", "discount": 12.0, "image": "http://localhost:8080/images/2f4c3aeb-c532-4724-ad65-c1e79883c5ed.png", "price": 48000.0, "productId": 218, "productName": "Business Laptop 15.6", "quantity": 25, "specialPrice": 42240.0 }];
// const pagination = {"pageNumber": 0, "pageSize": 20, "totalElements": 60, "totalPages": 3, "lastPage": false }

const {products , pagination} = useSelector((state) => state.products);
const { isLoading , errorMessage } = useSelector((state) => state.errors);
const [currentPage , setCurrentPage ] = useState(
  pagination?.pageNumber + 1 || 1 
);

useDashboardProductFilter();

 const tableRecords = products?.map((item) => {
  return {
    id: item.productId,
    productName: item.productName,
    description: item.description,
    discount: item.discount,
    image: item.image,
    price: item.price,
    quantity: item.quantity,
    specialPrice: item.specialPrice,
  }
});

const handleEdit = (product) => {

};

const handleDelete = (product) => {
  
};

const handleImageUpload = (product) => {
  
};

const handleProductView = (product) => {
  
};

const handlePaginationChange = (paginationModel) =>{

};
 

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




      {!emptyProduct && (
        <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase'>
          All Products 
        </h1>
      )}
      {isLoading ? (
        <Loader />
      ) : (
        <>
        {emptyProduct? (
          <div className="flex flex-col items-center justify-center text-gray-600 py-10">
            <FaBoxOpen size={50} className='mb-3'/>
            <h2 className="text-2xl font-semibold">
              No Products Created Yet
            </h2>
          </div>
        ) : (
          <div className='max-w-full '>
                <DataGrid
                    className='w-full'
                    rows={tableRecords}
                    columns={adminProductTableColumn(
                      handleEdit,
                      handleDelete,
                      handleImageUpload,
                      handleProductView)}
                    paginationMode='server'
                    rowCount={pagination?.totalElements || 0}
                    initialState={{
                      pagination: {
                        paginationModel: {
                          pageSize: pagination?.pageSize || 10,
                          page: currentPage - 1,
                        },
                      },
                    }}
                    onPaginationModelChange={handlePaginationChange}
                    disableRowSelectionOnClick
                    disableColumnResize
                    pageSizeOptions={[pagination?.pageSize || 10]}
                    pagination
                    paginationOptions={{
                      showFirstButton: true,
                      showLastButton: true,
                      hideNextButton: currentPage === pagination?.totalPages,
                    }}
                />
          </div>
        )}
        </>
      )}
    </div>
  )
}

export default AdminProducts;

