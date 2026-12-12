
const OrderTable = () => {
  return (
      <div>
          <h1 className="text-slate-800 text-3xl text-center font-bold pb-6 uppercase ">
            All Orders
          </h1>

          <DataGrid
                  rows={rows}
                  columns={columns}
                  initialState={{
                    pagination: {
                      paginationModel: {
                        pageSize: 5,
                      },
                    },
                  }}
                  pageSizeOptions={[5]}
                  checkboxSelection
                  disableRowSelectionOnClick
          />
      </div>
  )
}

export default OrderTable
