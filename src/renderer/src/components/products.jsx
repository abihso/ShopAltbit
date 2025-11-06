/* eslint-disable prettier/prettier */
import { BiEdit } from "react-icons/bi"; 
import { RiDeleteBin5Line } from "react-icons/ri";
import { useState, useEffect } from "react";
import { Alert } from "@mui/material";
import { BiSearchAlt } from "react-icons/bi"; 
import { MdDelete } from "react-icons/md"; 

const Products = () => {
  const [preView, setPreview] = useState(false);
  const [update,setUpdate] = useState(false)
  const [categories, setCategories] = useState([]);
  const [successMessage, setSuccessMessage] = useState(false);
  const [updateSuccessMessage, setUpdateSuccessMessage] = useState(false);
  const [products, setProducts] = useState([]);
  const [errorMessage, setErrorMessage] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(false);
  const [data, setData] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    quantity: "",
    picture: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      const categoryData = await window.electronAPI.getCategories.getCategory();
      setCategories(categoryData);
    };

    const fetchProducts = async () => {
      const productData = await window.electronAPI.getProducts.getProducts();
      setProducts(productData);
    };

    fetchProducts();
    fetchData();
  }, [deleteRecord]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setData({ ...data, picture: reader.result });
    reader.readAsDataURL(file);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await window.electronAPI.addProduct.addProduct(data);
      if (response.success) {
        setSuccessMessage(true);
        setDeleteRecord((pre) => !pre);
        setTimeout(() => setSuccessMessage(false), 2000);
      } else {
        throw new Error("Failed to save product");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(true);
      setTimeout(() => setErrorMessage(false), 2000);
    } finally {
      setData({
        category: "",
        name: "",
        description: "",
        price: "",
        quantity: "",
        picture: null,
      });
    }
  };
  const upDateRecord = async (e) => {
    e.preventDefault()
    setUpdate(false)
    console.log(data)
    await window.electronAPI.updateproduct.updateproduct(data)
    setUpdateSuccessMessage(true)
    setTimeout(() => setUpdateSuccessMessage(false), 3000);
    setDeleteRecord((pre) => !pre);
     setUpdate(true)
  }
  const handleDelete = async (id) => {
    const response = await window.electronAPI.deleteProduct.deleteProduct(id);
    if (response) setDeleteRecord((pre) => !pre);
  };
const formatMoney = (v) =>
    Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); 
   const handleSearch = async (value) => {
     const response = await window.electronAPI.searchProductByValue.searchProductByValue(value);
    setProducts(response)
  }
  return (
   <div className="w-full h-full bg-[#F7FCFF] px-5 pt-2 " >
         {preView && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-[#7f7f7f70] flex justify-center">
          <div className="w-2/4 bg-white h-fit mt-8 rounded-md shadow-md">
            <div className="text-xl border-b border-[#989fa842] py-5 px-6 font-semibold">
              Product Form
            </div>
            <div className="px-6 py-7">
              {successMessage && <Alert severity="success">Product saved successfully</Alert>}
              {updateSuccessMessage && <Alert severity="success">Product updated successfully</Alert>}
              {errorMessage && <Alert severity="error">Failed to save product</Alert>}

              <form onSubmit={update ? upDateRecord : handleAddProduct} method="post">
                <div className={update ? " gap-3" : "flex gap-3"}>
                  <div className="w-full">
                    {
                      !update && <><label htmlFor="category">Category</label> <br /></>
                    }
                    {
                      update ? null :( <select
                      name="category"
                      id="category"
                      value={data.category}
                      onChange={(e) => setData({ ...data, category: e.target.value })}
                      required
                      className="border border-[#7f7f7f70] p-2 w-full rounded-md"
                    >
                      <option value="">Select Category</option>
                      {categories.map((item, index) => (
                        <option key={index} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>)
                   }
                  </div>
                  <div className="w-full">
                    <label htmlFor="name">Name</label> <br />
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      className="border border-[#7f7f7f70] p-1 w-full rounded-md"
                    />
                  </div>
                </div>

                {
                  !update && <div className="mt-5">
                  <label htmlFor="Picture">Picture</label> <br />
                  <input
                    type="file"
                    name="Picture"
                    id="Picture"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="border border-[#7f7f7f70] p-1 w-full rounded-md"
                  />
                </div>
                }

                <div className="mt-5">
                  <label htmlFor="desc">Description</label> <br />
                  <textarea
                    name="desc"
                    id="desc"
                    required
                    value={data.description}
                    onChange={(e) => setData({ ...data, description: e.target.value })}
                    className="border border-[#7f7f7f70] p-2 w-full rounded-md min-h-20"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="quantity">Quantity</label> <br />
                  <input
                    type="number"
                    min={0}
                    name="quantity"
                    id="quantity"
                    value={data.quantity}
                    onChange={(e) => setData({ ...data, quantity: e.target.value })}
                    required
                    className="border border-[#7f7f7f70] p-1 w-full rounded-md"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="price">Price</label> <br />
                  <input
                    type="number"
                    min={0}
                    name="price"
                    id="price"
                    value={data.price}
                    onChange={(e) => setData({ ...data, price: e.target.value })}
                    required
                    className="border border-[#7f7f7f70] p-1 w-full rounded-md"
                  />
                </div>

                <div className="flex justify-end pr-5 border-t py-4 gap-3 border-[#7f7f7f70] mt-4">
                  <button type="submit" className="p-3 bg-[#28A745] w-20 rounded-md text-white">
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreview((pre) => !pre)
                      setUpdate(false)
                    }}
                    className="p-3 bg-[#6C757D] w-20 rounded-md text-white"
                  >
                    Close
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
         <p className="text-[13px] " style={{ fontWeight: "bolder" }} >Welcome back,{window.localStorage.getItem("username").toLocaleUpperCase()}</p>
         <p className="text-[13px] mt-2" style={{ fontWeight: "bolder" }} >
           Product Management
         </p>
         <div className="h-[530px] rounded-2xl text-white px-7 py-9 bg-[#3D3D46] mt-3" >
           <div className="flex justify-between" >
             <div className="w-full">
               <p>Products</p>
             </div>
             <div className="w-full flex items-center">
               <BiSearchAlt className="text-2xl -mr-8" />
               <input type="search" onChange={(e) => handleSearch(e.target.value)} placeholder="Search" className="border rounded-2xl p-1 pl-10 w-full" id="" />
             </div>
             <div className="w-full flex justify-end">
               <button onClick={() => {
                  setData({
                      category: "",
                      name: "",
                      description: "",
                      price: "",
                      quantity: "",
                      picture: null,
                    });
                  setPreview((pre) => !pre)
                }} className="bg-[#5F6361] w-32 rounded-[10px]" >Add Product</button>
             </div>
           </div>
            {/* Header Row */}
           <div className="grid grid-cols-12 mt-6 ">
             <div className="col-span-1 text-[12px]">#</div>
             <div className="col-span-2 text-[12px]">Product Name</div>
             {/* <div className="col-span-2 text-[12px]">Category</div> */}
             <div className="col-span-2 text-[12px]">Unit Price</div>
             <div className="col-span-1 text-[12px]">Stock</div>
             <div className="col-span-2 text-[12px]">Status</div>
             <div className="col-span-2 text-center text-[12px]">Action</div>
           </div>
          <div className="max-h-80 overflow-y-scroll min-h-80 custom-scroll">
            {
              products.map((item,index) => (
                <div key={index} className="grid grid-cols-12 mt-6 ">
                  <div className="col-span-1 text-[12px]">{++index }</div>
                  <div className="col-span-2 text-[12px]">{item.name }</div>
                  {/* <div className="col-span-2 text-[12px]">{item.name }</div> */}
                  <div className="col-span-2 text-[12px]">{Number(formatMoney(item.price)).toLocaleString("en-GH", {style: "currency",currency: "GHS",})}</div>
                  <div className="col-span-1 text-[12px]">{item.quantity }</div>
                  <div className={`col-span-2 text-[12px] ${item.quantity < 10 ? "text-red-500" : "text-green-500"}`}>{item.quantity == 0 ? "Not Available" : item.quantity  < 10 ? "Low Stock" : "Available"}</div>
                  <div className="col-span-2 text-center text-[12px] flex items-center justify-center">
                    <MdDelete onClick={() => handleDelete(item.id)}  className="text-xl text-[#FF0000]" />
                  </div>
                </div>
              ))
            }
          </div>
         </div>
  <style>{`
    .custom-scroll::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scroll::-webkit-scrollbar-track {
      background: #2f2f36;
      border-radius: 10px;
    }
    .custom-scroll::-webkit-scrollbar-thumb {
      background-color: #90E3FD;
      border-radius: 10px;
      transition: background-color 0.3s ease;
    }
    .custom-scroll::-webkit-scrollbar-thumb:hover {
      background-color: #66d1fa;
    }
  `}</style>
    </div>
  );
};

export default Products;
