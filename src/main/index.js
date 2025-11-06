/* eslint-disable prettier/prettier */
import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { PosPrinter } from "electron-pos-printer";
import fs from "fs";
import { dialog } from "electron";
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { hashPassword } from '../../utils/password-config'
import { addCategory, addProduct, allCategories, allOrders, allProducts, allUsers, createUser, deleteCategory, deleteProduct, deleteUser, pay, singleUser, updateUser, verifyUser,specifficOrder,searchByDate, deleteOrder, getSettings, updateSettings, updateProduct, updatePassword, dashboard, searchByValue,searchCategoryByValue,searchProductByValue, updateOrder } from '../../utils/operations'
let mainWindow = null
function createWindow() {
  // Create the browser window.
   mainWindow = new BrowserWindow({
    height: 670,
    show: false,
    autoHideMenuBar: true,   
    fullscreen: true,    
    fullscreenable: false,
    // minWidth:1300,
    alwaysOnTop: false,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      contextIsolation: true,
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    },
    title:"Altbit Company ltd"
  })
  mainWindow.webContents.openDevTools()
  
  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })
 
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}


app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })
  createWindow()
  ipcMain.handle("register-user", (event, data) => {
    try {
      const password = hashPassword(data.password);
      const result = createUser(data.username, data.name, password, data.type);
      
      return { 
        success: true,
        changes: result.changes,
        lastInsertRowid: result.lastInsertRowid
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  });
  ipcMain.handle("add-categories", (event, data) => {
    try {
      const result = addCategory(data);
      return { 
        success: true,
        changes: result.changes,
        lastInsertRowid: result.lastInsertRowid
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  });
  ipcMain.handle("add-product", (event, data) => {
  
    try {
      const result = addProduct(data);
      console.log(result)
      return { 
        success: true,
        changes: result.changes,
        lastInsertRowid: result.lastInsertRowid
      };
    } catch (error) {
      console.log(error)
      return {
        success: false,
        error: error.message
      };
    }
  });
  ipcMain.handle("get-all-users", () => allUsers())
  ipcMain.handle("get-categories", () => allCategories())
  ipcMain.handle("get-products", () => allProducts())
  ipcMain.handle("get-settings", () => getSettings())
  ipcMain.handle("get-orders", () => allOrders())
  ipcMain.handle("get-order", (e,id) => specifficOrder(id))
  ipcMain.handle("updateuser-user", (e,data) => updateUser(data))
  ipcMain.handle("update-product", (e,data) => updateProduct(data))
  ipcMain.handle("update-settings", (e,data) => updateSettings(data))
  ipcMain.handle("update-order", (e,data) => updateOrder(data))
  ipcMain.handle("get-user", (e,id) => singleUser(id))
  ipcMain.handle("delete-user", (e,id) => deleteUser(id))
  ipcMain.handle("delete-category", (e,id) => deleteCategory(id))
  ipcMain.handle("delete-product", (e,id) => deleteProduct(id))
  ipcMain.handle("delete-order", (e,id) => deleteOrder(id))
  ipcMain.handle("pay",(e,data) => pay(data))
  ipcMain.handle("searchByDate",(e,data) => searchByDate(data))
  ipcMain.handle("searchByValue",(e,value) => searchByValue(value))
  ipcMain.handle("searchCategoryByValue",(e,value) => searchCategoryByValue(value))
  ipcMain.handle("searchProductByValue",(e,value) => searchProductByValue(value))
  ipcMain.handle("verify",(e,data) => verifyUser(data))
  ipcMain.handle("change-password",(e,data) => updatePassword(data))
  ipcMain.handle("dashboard",(e,date) => dashboard(date))
  ipcMain.handle("print-document", async () => {
  try {
    const pdfData = await mainWindow.webContents.printToPDF({
      printBackground: true,
      landscape: false,
    });

    const { filePath } = await dialog.showSaveDialog({
      title: "Save PDF",
      defaultPath: "document.pdf",
      filters: [{ name: "PDF Files", extensions: ["pdf"] }],
    });

    if (filePath) {
      fs.writeFileSync(filePath, pdfData);
      return { success: true, path: filePath };
    } else {
      return { success: false, message: "Save cancelled" };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
  });
  ipcMain.handle("print-receipt", async (event, payload) => {
  try {
    const items = payload.items.map((item) => ({
      type: "text",
      value: `${item.qty} x ${item.name} - ₵${item.price}`,
      style: { fontSize: "10px" },
    }));
    const now = new Date();
    const timeString = now.toLocaleTimeString(); 

    const printData = [
      { type: "text", value: "Adocta Shop-Navrongo[Sandema-Road]", style: { fontSize: "14px", textAlign: "left", fontWeight: "700" } },
      { type: "text", value: `Order No: ${payload.order_number}`, style: { fontSize: "10px" } },
      { type: "text", value: "--------------------------------------" },
      ...items,
      { type: "text", value: "--------------------------------------" },
      { type: "text", value: `Total: ₵${payload.total_amount.toFixed(2)}`, style: { textAlign: "right" } },
      { type: "text", value: `Tendered: ₵${payload.total_tendered.toFixed(2)}`, style: { textAlign: "right" } },
      { type: "text", value: `Change: ₵${(payload.total_tendered - payload.total_amount).toFixed(2)}`, style: { textAlign: "right" } },
      { type: "text", value: `Time: ${timeString}`, style: { fontSize: "10px" } },
      { type: "text", value: `Agent: ${payload.agent}`, style: { fontSize: "10px" } },
      { type: "text", value: `Contact: ${payload.contact}`, style: { fontSize: "10px" } },
      { type: "text", value: "Thank you for your purchase!", style: { textAlign: "center", fontSize: "10px" } },
      { type: "text", value: `Software Developed by : AltBit Tech ltd`, style: { fontSize: "10px" } },
    ];

    await PosPrinter.print(printData, {
      printerName: "Epson", // replace with printer’s actual name
      preview: true,
      silent: true,
      width: "190px",
      margin: "0 0 0 0",
      copies: 2,
    });

    return "printed";
  } catch (err) {
    console.error("Print error:", err);
    return "print_failed";
  }
  });
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})