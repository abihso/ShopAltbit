import { MdDelete } from "react-icons/md"; 
/* eslint-disable prettier/prettier */
import { useEffect, useRef, useState } from "react";
import { BiHome } from "react-icons/bi";
import { assets } from "../assets/assets";
import NavBar from "../components/nav-bar";
import AlertMessage from "../components/alert";
import { useNavigate } from "react-router-dom";

const TakeOrders = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([]);
  const [printing,setPrinting] = useState(false)
  const [error,setError] = useState(false)
  const [success,setSuccess] = useState(false)
  const [products, setProducts] = useState([]);
  const [orderItems, setOrderItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [orderNumber, setOrderNumber] = useState(() => Math.floor(Math.random() * 900000000) + 10000);
  const [showPayModal, setShowPayModal] = useState(false);
  const [tenderedDisplay, setTenderedDisplay] = useState("");
  const [tenderedValue, setTenderedValue] = useState(0);
  const [change, setChange] = useState(0);
  const totalAmount = orderItems.reduce((s, it) => s + it.qty * it.price, 0);
  const formatMoney = (v) =>
    Number(v || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function addProductToOrder(product) {
    if (!product || !("id" in product)) return;

    const availableQty = Number(product.stock || product.quantity || 0);
    if (availableQty <= 0) {
      setError(`"${product.name}" is out of stock.`)
      setTimeout(() => {
        setError(false)
      },2500)
      return;
    }

    setOrderItems((prev) => {
      const existing = prev.find((p) => p.product_id === product.id);
      if (existing) {
        if (existing.qty >= availableQty) {
            setError(`Only ${availableQty} of "${product.name}" available.`)
            setTimeout(() => {
            setError(false)
          },2500)
          
          return prev;
        }
        return prev.map((p) =>
          p.product_id === product.id
            ? { ...p, qty: p.qty + 1, amount: (p.qty + 1) * p.price }
            : p
        );
      }
      return [
        ...prev,
        {
          product_id: product.id,
          name: product.name || "Item",
          price: Number(product.price) || 0,
          qty: 1,
          amount: Number(product.price) || 0,
          item_id: null,
          stock: availableQty,
        },
      ];
    });
  }
  function updateQty(product_id, qty) {
    let q = parseInt(qty, 10);
    if (isNaN(q) || q < 1) q = 1;

    setOrderItems((prev) =>
      prev.map((p) => {
        if (p.product_id === product_id) {
          const maxQty = Number(p.stock || 0);
          if (q > maxQty) {
             setError(`Only ${maxQty} of "${p.name}" available.`)
            setTimeout(() => {
            setError(false)
          },2500)
          
            q = maxQty;
          }
          return { ...p, qty: q, amount: q * p.price };
        }
        return p;
      })
    );
  }
  function removeItem(product_id) {
    setOrderItems((prev) => prev.filter((p) => p.product_id !== product_id));
  }
  function clearOrder() {
    setOrderItems([]);
    setOrderNumber(Math.floor(Math.random() * 900000000) + 10000);
  }
  function openPayModal() {
    if (orderItems.length === 0) {
       setError(`Please add at least 1 product first.`)
            setTimeout(() => {
            setError(false)
          },2500)
      return;
    }
    setTenderedDisplay("");
    setTenderedValue(0);
    setChange(0);
    setShowPayModal(true);
  }
  function onTenderedChange(raw) {
    const cleaned = String(raw).replace(/[^0-9,.]/g, "");
    const numeric = cleaned.replace(/,/g, "") || "0";
    const asNum = parseFloat(numeric);
    setTenderedValue(isNaN(asNum) ? 0 : asNum);
    setTenderedDisplay(cleaned === "" ? "" : Number(isNaN(asNum) ? 0 : asNum).toLocaleString("en-US"));
    setChange((isNaN(asNum) ? 0 : asNum) - totalAmount);
  }
  async function submitPayment(e) {
    e.preventDefault();
    const payload = {
      order_number: orderNumber,
      total_amount: totalAmount,
      total_tendered: tenderedValue,
      items: orderItems,
      created_at: new Date().toISOString(),
      agent: window.localStorage.getItem("name"),
      contact: window.localStorage.getItem("contact"),
      status: "Paid"
    };
    setPrinting(true)
    try {
      const response = await window.electronAPI.pay.pay(payload);
      if (response == "paid") {
        setSuccess("Payment saved")
        setTimeout(() => {
          setSuccess(false)
        }, 2500);
        try {
          const printResponse = await window.electronAPI.printReceipt.printReceipt(payload);
          console.log("Print result:", printResponse);
          setPrinting(false)
        } catch (err) {
          console.error("Print failed:", err);
        }
      } else {
         setError("Payment not saved")
        setTimeout(() => {
          setError(false)
        }, 2500);
      }
    } catch (error) {
      console.log(error);
    }

    setShowPayModal(false);
    clearOrder();
  }
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => String(p.category_id) === String(selectedCategory));

  const tenderRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      try {
        if (!window?.electronAPI?.getProducts?.getProducts) return;
        const data = await window.electronAPI.getProducts.getProducts();
        if (!mounted) return;
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    const fetchCategories = async () => {
      try {
        if (!window?.electronAPI?.getCategories?.getCategory) return;
        const data = await window.electronAPI.getCategories.getCategory();
        if (!mounted) return;
        const list = Array.isArray(data) ? data : [];
        setCategories([{ id: "all", name: "All" }, ...list.filter((c) => String(c.id) !== "all")]);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchProducts();
    fetchCategories();

    if (showPayModal && tenderRef.current) tenderRef.current.focus();

    return () => {
      mounted = false;
    };
  }, [showPayModal]);

  return (
    <div className="p-4">
      <NavBar />
      {
        error
        &&
        <div className="fixed top-0 left-0 right-0 h-20 flex justify-center items-center" >
            <AlertMessage severity={"warning"} message={error} />
        </div>
      }
      {
        success
        &&
        <div className="fixed top-0 left-0 right-0 h-20 flex justify-center items-center" >
            <AlertMessage severity={"success"} message={success} />
        </div>
      }
      <style>{`
        .bg-gradient-primary{
          background: linear-gradient(149deg, rgba(119,172,233,1) 5%, rgba(83,163,255,1) 10%, rgba(46,51,227,1) 41%, rgba(40,51,218,1) 61%, rgba(75,158,255,1) 93%, rgba(124,172,227,1) 98%);
        }
        .btn-primary-gradient{
          background: linear-gradient(to right, #1e85ff 0%, #00a5fa 80%, #00e2fa 100%);
        }
      `}</style>

      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* === Product List === */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded shadow">
              <div className="px-4 py-3 border-b text-dark">
                <b>Products</b>
              </div>
              <div className="p-4">
                {/* Category Buttons */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCategory(String(c.id))}
                      className={`px-3 py-1 rounded ${
                        String(selectedCategory) === String(c.id)
                          ? "btn-primary-gradient text-white"
                          : "bg-[#123E59] text-white"
                      }`}
                    >
                      <b>{c.name}</b>
                    </button>
                  ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => addProductToOrder(p)}
                      className="prod-item text-center  rounded p-2 cursor-pointer hover:opacity-80"
                    >
                      {/* Updated Product Image with standard sizing */}
                      <img 
                        src={p.image || assets["user"]} 
                        alt={p.name} 
                        className="rounded mb-2 w-full aspect-square object-cover"
                        style={{ 
                          minHeight: '90px',
                          maxHeight: '200px'
                        }}
                      />
                      <div className="text-sm font-medium">{p.name}</div>
                      <div className="text-xs text-gray-600">₵{formatMoney(p.price)}</div>
                      <div className="text-xs text-gray-400">Stock: {p.stock || p.quantity || 0}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-4 py-3 border-t flex justify-center gap-3">
                <button onClick={openPayModal} className="bg-[#123E59] text-white px-4 py-2 rounded text-sm">
                  Pay now
                </button>
                
              </div>
            </div>
          </div>

          {/* === Order List === */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded shadow">
              <div className="px-4 py-3 border-b flex justify-between items-center">
                <b>Order List</b>
                <a  onClick={() => navigate("/dashboard")} className="flex cursor-pointer items-center gap-1 bg-[#123E59] text-white px-3 py-1 rounded">
                  <BiHome className="text-xl" /> Home
                </a>
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <label>Order No.</label>
                  <input
                    type="number"
                    className="border rounded p-1 text-sm"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(parseInt(e.target.value || orderNumber, 10))}
                  />
                </div>

                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th>QTY</th>
                      <th>Item</th>
                      <th>Amount</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.length > 0 ? (
                      orderItems.map((row) => (
                        <tr key={row.product_id} className="border-t">
                          <td className="py-1">
                            <div className="flex items-center gap-1 justify-center">
                              <button onClick={() => updateQty(row.product_id, row.qty - 1)} className="px-2 border rounded">
                                -
                              </button>
                              <input
                                type="number"
                                value={row.qty}
                                min="1"
                                max={row.stock}
                                onChange={(e) => updateQty(row.product_id, e.target.value)}
                                className="w-12 text-center border rounded"
                              />
                              <button onClick={() => updateQty(row.product_id, row.qty + 1)} className="px-2 border rounded">
                                +
                              </button>
                            </div>
                          </td>
                          <td>
                            {row.name} <br />
                            <small className="text-gray-500">₵{formatMoney(row.price)}</small>
                          </td>
                          <td className="text-right">₵{formatMoney(row.amount)}</td>
                          <td>
                            <button onClick={() => removeItem(row.product_id)} className="text-red-600 ml-2">
                              <MdDelete className="text-xl" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="py-6 text-center text-gray-500">
                          No items
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div className="mt-3 text-right font-bold">Total: ₵{formatMoney(totalAmount)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === Pay Modal === */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-md w-96">
            <div className="p-4 border-b flex justify-between items-center">
              <b>Pay</b>
              <button onClick={() => setShowPayModal(false)}>×</button>
            </div>
            <div className="p-4">
              <div className="mb-3">
                <label>Amount Payable</label>
                <input
                  readOnly
                  value={formatMoney(totalAmount)}
                  className="w-full text-right p-2 border rounded"
                />
              </div>
              <div className="mb-3">
                <label>Amount Tendered</label>
                <input
                  ref={tenderRef}
                  value={tenderedDisplay}
                  onChange={(e) => onTenderedChange(e.target.value)}
                  className="w-full text-right p-2 border rounded"
                />
              </div>
              <div className="mb-3">
                <label>Change</label>
                <input
                  readOnly
                  value={formatMoney(change)}
                  className="w-full text-right p-2 border rounded"
                />
              </div>
            </div>
            <div className="p-4 border-t text-right">
              <button onClick={() => setShowPayModal(false)} className="px-4 py-2 border rounded mr-2">
                Cancel
              </button>
              <button disabled={printing} onClick={submitPayment} className="px-4 py-2 btn-primary-gradient text-white rounded">
                {
                  printing ? "Printing" : "Pay now"
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TakeOrders;