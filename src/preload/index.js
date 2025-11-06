/* eslint-disable prettier/prettier */
import { contextBridge,ipcRenderer } from 'electron'

// Expose APIs with both new and old names for compatibility
const api = {
  registeruser: {
    register: (data) => ipcRenderer.invoke('register-user', data)
  },
  updateuser: {
    updateuser: (data) => ipcRenderer.invoke('updateuser-user', data)
  },
  updateproduct: {
    updateproduct: (data) => ipcRenderer.invoke('update-product', data)
  },
  getAllUsers: {
    getUsers: () => ipcRenderer.invoke('get-all-users')
  },
  getUser: {
    getUser: (id) => ipcRenderer.invoke('get-user',id)
  },
  deleteUser: {
    deleteUser: (id) => ipcRenderer.invoke('delete-user', id)
  },
  addCategory: {
    addCategory: (data) => ipcRenderer.invoke("add-categories",data)
  },
  getCategories: {
    getCategory: () => ipcRenderer.invoke("get-categories")
  },
  deleteCategory: {
    deleteCategory: (id) => ipcRenderer.invoke('delete-category', id)
  },
  addProduct: {
    addProduct: (data) => ipcRenderer.invoke("add-product",data)
  },
  deleteProduct: {
    deleteProduct: (id) => ipcRenderer.invoke('delete-product', id)
  },
  deleteOrder: {
    deleteOrder: (id) => ipcRenderer.invoke('delete-order', id)
  },
  getProducts: {
    getProducts: () => ipcRenderer.invoke("get-products")
  },
  getSettings: {
    getSettings: () => ipcRenderer.invoke("get-settings")
  },
  updateSettings: {
    updateSettings: (data) => ipcRenderer.invoke("update-settings",data)
  },
  updateOrder: {
    updateOrder: (data) => ipcRenderer.invoke("update-order",data)
  },
  getOrders: {
    getOrders: () => ipcRenderer.invoke("get-orders")
  },
  getOrder: {
    getOrder: (id) => ipcRenderer.invoke("get-order",id)
  },
  pay: {
    pay : (data) => ipcRenderer.invoke("pay",data)
  },
  printReceipt: {
    printReceipt: (data) => ipcRenderer.invoke("print-receipt", data)
  }
  ,
  printDocument: {
    printDocument: () => ipcRenderer.invoke("print-document")
  },
  searchByDate: {
    searchByDate:(data) => ipcRenderer.invoke("searchByDate",data)
  }
  ,
  searchByValue: {
    searchByValue:(value) => ipcRenderer.invoke("searchByValue",value)
  },
  searchCategoryByValue: {
    searchCategoryByValue:(value) => ipcRenderer.invoke("searchCategoryByValue",value)
  },
  searchProductByValue: {
    searchProductByValue:(value) => ipcRenderer.invoke("searchProductByValue",value)
  },
  verify: {
    verify:(data) => ipcRenderer.invoke("verify",data)
  },
  changePassword: {
    changePassword:(data) => ipcRenderer.invoke("change-password",data)
  }
  ,
  dashboard: {
    dashboard:(date) => ipcRenderer.invoke("dashboard",date)
  }
}
contextBridge.exposeInMainWorld('electronAPI', api)

