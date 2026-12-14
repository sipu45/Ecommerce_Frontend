import { DataGrid } from "@mui/x-data-grid"

const OrderTable = () => {

  const columns = [
  { 
    sortable: false,
    disableColumnMenu: true,
    field: 'id',
    headerName: "orderId",
    minWidth: 180,
    headerAlign: 'center',
    editable: false,
    headerClassName: 'text-black font-semibold border',
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className="text-center"> Order ID </span>

   },
  { 
    sortable: false,
    disableColumnMenu: true,
    field: 'firstName',
    headerName: "firstName",
    minWidth: 180,
    headerAlign: 'center',
    editable: false,
    headerClassName: 'text-black font-semibold border',
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className="text-center"> First Name </span>

   },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 150,
    editable: true,
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'fullName',
    headerName: 'Full name',
    rowHeader: true,
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  },
];

const rows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 14 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 31 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 31 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 11 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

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
