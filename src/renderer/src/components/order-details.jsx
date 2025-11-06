/* eslint-disable prettier/prettier */
/* eslint-disable react/prop-types */

const OrderDetails = ({data,items,sum}) => {
  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center" >
          <div className="w-2/4 bg-white h-fit mt-12" >
            <div className="text-xl border-b border-[#989fa842] py-5 px-6" >
              Order Details
            </div>
            <p className="text-center py-5" >Reciept</p>
            <div className="flex justify-center " >
            <div className="w-2/3 text-sm border-t py-4 border-[#7f7f7f70]" >
                <p>Order Number: { data.order_number}</p>
              <p></p>
            </div>
          </div>
            <div className="flex justify-center " >
            <div className="w-2/3 text-sm border-t py-4 border-[#7f7f7f70]" >
              <p>Order List</p>
              <div className="grid grid-cols-12" >
                  <div className="col-span-3" >QTY</div>
                  <div className="col-span-3" >Order</div>
                  <div className="col-span-6 text-right" >Amount</div>
              </div>
              <div className="max-h-20 overflow-y-scroll" >
                {
                  items.map((item, index) => {
                    sum += item.amount
                    console.log(item)
                  return <div key={index} className="grid grid-cols-12" >
                          <div className="col-span-3" > {item.qty} </div>
                          <div className="col-span-3" >{item.name} <br /> <span className="text-[9px]" >({item.price})</span> </div>
                          <div className="col-span-6 text-right" >{item.amount}</div>
                        </div>
                        })
                      }
              </div>
            </div>
          </div>
            <div className="flex justify-center " >
              <div className="w-2/3 text-sm border-y py-4 border-[#7f7f7f70]" >
               <div className="flex justify-between" >
                <p>Total Amount</p>
                  <p>{ sum }</p>
               </div>
               <div className="flex justify-between" >
                <p>Amount Tendered</p>
                  <p>{ data.total_tendered }</p>
               </div>
               <div className="flex justify-between" >
                <p>Change</p>
                  <p>{ data.total_tendered - sum}</p>
               </div>
              </div>
          </div>
          <div className="flex justify-center pt-3 " >
              Order No. <br /> { data.order_number}
          </div>
          <div className="flex justify-end pr-5 border-t py-4 gap-3 border-[#7f7f7f70]" >
              <button onClick={() => window.print()} className="p-3 bg-[#28A745] w-20 rounded-md text-white" >Print</button>
              <button className="p-3 bg-[#6C757D] w-20 rounded-md text-white"  >Close</button>
          </div>
        </div>
      </div>
  )
}

export default OrderDetails