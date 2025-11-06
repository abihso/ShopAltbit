/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
import bcrypt from "bcrypt"
import { initializeDatabase } from "../src/main/config/db";
export const createUser = (username, name, password, type) => {
  const db = initializeDatabase();
  const stm = db.prepare(
    `INSERT INTO users (username, name, password, type) 
     VALUES (?, ?, ?, ?)`
  );
  
  const result = stm.run([username, name.toUpperCase(), password, type]);
  
  return {
    changes: result.changes,
    lastInsertRowid: result.lastInsertRowid
  };
};
export const verifyUser = (data) => {
  const db = initializeDatabase()
  const results = db.prepare("SELECT * FROM users WHERE username = ?")
  const user = results.get(data.username)
  if (user && bcrypt.compareSync(data.password,user.password)) {
    user.password = ""
    return {
      ...user,
      success: true,
      message : "user is verified"
    }
  } else {
     return {
      success: false,
      message : "user is not verified"
    }
  }
}
export const updatePassword = (data) => {
  const db = initializeDatabase()
  const results = db.prepare("SELECT * FROM users WHERE username = ?")
  const user = results.get(data.username)
 try {
   if (user && bcrypt.compareSync(data.oldPass,user.password)) {
     const stmt = db.prepare("update users set password=? where username=?")
    const r = stmt.run([bcrypt.hashSync(data.newPass,10),data.username])
    return {
      r,
      success: true,
      message : "password updated"
    }
  } else {
     return {
      success: false,
      message : "wrong password"
    }
  }
 } catch (error) {
  console.log(error.message)
 }
}
export const allUsers = () => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM users")
  const results = stmt.all()
  return results
}
export const searchByDate = (data) => {
  const db = initializeDatabase();
  console.log(data)
  let stmt
  let results
  if (data.day) {
    stmt = db.prepare("SELECT * FROM orders WHERE created_at LIKE ? ");
    results = stmt.all(`${data.value}%`);
  } else {
    stmt = db.prepare("SELECT * FROM orders WHERE created_at LIKE ?");
    results = stmt.all(`${data.value.slice(0,7)}%`);
  }
  // db.close(); // optional but recommended if you’re done with the db
  return results;
};
export const searchByValue = (value) => {
  const db = initializeDatabase();
  let stmt
  let results
 
    stmt = db.prepare("SELECT * FROM orders WHERE created_at LIKE ? OR order_number LIKE ? ");
    results = stmt.all([`${value}%`,`${value}%`]);
  return results;
};
export const searchCategoryByValue = (value) => {
  const db = initializeDatabase();
  let stmt
  let results
 
    stmt = db.prepare("SELECT * FROM categories WHERE created_at LIKE ? OR name LIKE ? OR description LIKE ? ");
    results = stmt.all([`${value}%`,`${value}%`,`${value}%`]);
  return results;
};
export const searchProductByValue = (value) => {
  const db = initializeDatabase();
  let stmt
  let results
 
    stmt = db.prepare("SELECT * FROM products WHERE created_at LIKE ? OR name LIKE ? OR description LIKE ? ");
    results = stmt.all([`${value}%`,`${value}%`,`${value}%`]);
  return results;
};
export const allCategories = () => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM categories")
  const results = stmt.all()
  return results
}
export const singleUser = (id) => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT id,username,name,type FROM users where id=?")
  const results = stmt.get([id])
  return results
}
export const deleteUser = (id) => {
  console.log(id) 
  const db = initializeDatabase();
  const stmt = db.prepare("DELETE FROM users WHERE id = ?")
  const results = stmt.run([Number(id)])
  return results.changes
}
export const deleteCategory = (id) => {
  console.log(id) 
  const db = initializeDatabase();
  const stmt = db.prepare("DELETE FROM categories WHERE id = ?")
  const results = stmt.run([Number(id)])
  return results.changes
}
export const updateUser = (data) => {
  const db = initializeDatabase();
  const stmt = db.prepare("update users set name=?, username=?,type=? where id=?")
  const results = stmt.run([data.name, data.username, data.type, data.id])
  return results
}
export const updateProduct = (data) => {
  const db = initializeDatabase();
  const stmt = db.prepare("update products set name=?, description=?, price=?, quantity=? where id=?")
  const results = stmt.run([data.name, data.description, data.price, data.quantity, data.id])
  return results
}
export const updateOrder = (data) => {
  const db = initializeDatabase();
  const stmt = db.prepare("update orders set total_amount=?, agent=?, status=? where id=?")
  const results = stmt.run([data.total_amount, data.agent, data.status, data.id])
  return results
}
export const addCategory = (data) => {
  const db = initializeDatabase()
  const stmt = db.prepare("INSERT INTO categories(name,description) VALUES(?,?)")
  return stmt.run([String(data.name), String(data.description)])
}
export const addProduct = (data) => {
  const db = initializeDatabase()
  const base64Data = data.picture ? data.picture.split(",")[1] : null;
  const imageBuffer = base64Data ? Buffer.from(base64Data, "base64") : null;
  const stmt = db.prepare("INSERT INTO products(category_id,name,description,price,image,quantity) VALUES(?,?,?,?,?,?)")
  return stmt.run([String(data.category),String(data.name), String(data.description),Number(data.price),imageBuffer,Number(data.quantity)])
}
export const deleteProduct = (id) => {
  console.log(id) 
  const db = initializeDatabase();
  const stmt = db.prepare("DELETE FROM products WHERE id = ?")
  const results = stmt.run([Number(id)])
  return results.changes
}
export const deleteOrder = (id) => {
  const db = initializeDatabase();
  const stmt = db.prepare("DELETE FROM orders WHERE id = ?")
  const results = stmt.run([Number(id)])
  return results.changes
}
export const allProducts = () => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM products");
  const results = stmt.all();

  // Properly map and return new array with Base64 images
  const formatted = results.map(p => ({
    ...p,
    image: p.image
      ? `data:image/png;base64,${Buffer.from(p.image).toString('base64')}`
      : null,
  }));

  return formatted;
};
export const getSettings = () => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM settings limit 1");
  const results = stmt.all();
  return results[0];
};
export const updateSettings = (data) => {
  const db = initializeDatabase();
  const stmt = db.prepare("update settings set name=?, email=?,contact=?,information=?,img=? where id=?")
  const results = stmt.run([data.name, data.email, data.contact, data.information, data.img, data.id])
  console.log(results)
  return results
}
export const allOrders = () => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM orders")
  const results = stmt.all()
  return results
}
export const specifficOrder = (id) => {
  const db = initializeDatabase();
  const stmt = db.prepare("SELECT * FROM orders where id = ?")
  const results = stmt.get([Number(id)])
  return results
}
export const pay = (data) => {
  const db = initializeDatabase();
  const r = []
  try {
    data.items.map((item) => {
      const stmt = db.prepare(`update products set quantity=quantity-${item.qty} where id=${item.product_id}`)
      stmt.run()
      r.push(stmt)
    })
    const record = db.prepare("INSERT INTO orders(total_amount,total_tendered,order_number,status,items,agent) VALUES(?,?,?,?,?,?)")
    record.run([Number(data.total_amount),Number(data.total_tendered),String(data.order_number),String(data.status),JSON.stringify(data.items),String(data.agent)])
  } catch (error) {
    return "Contact the developer"
  }
  return "paid"
}
export const dashboard = (date) => {
  const db = initializeDatabase();
  // --- Basic counts ---
  const rowCountUsers = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
  const rowCountCategory = db.prepare('SELECT COUNT(*) AS count FROM categories').get().count;
  const rowCountProducts = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;

  // --- Orders count ---
  const todayOrders = db.prepare(`SELECT COUNT(*) AS count FROM orders WHERE DATE(created_at) = DATE('now','localtime')`).get().count;
  const thisMonthOrders = db.prepare(`SELECT COUNT(*) AS count FROM orders WHERE strftime('%m', created_at) = strftime('%m', 'now')`).get().count;
  const lastMonthOrders = db.prepare(`SELECT COUNT(*) AS count FROM orders WHERE strftime('%m', created_at) = strftime('%m', 'now', '-1 month')`).get().count;

  // --- Sales totals (today + last 3 weeks) ---
  const todaySales = db.prepare(`
    SELECT IFNULL(SUM(total_amount), 0) AS total 
    FROM orders 
    WHERE DATE(created_at) = DATE('now','localtime')
  `).get().total;

  const lastWeekSales = db.prepare(`
    SELECT IFNULL(SUM(total_amount), 0) AS total 
    FROM orders 
    WHERE DATE(created_at) BETWEEN DATE('now', '-7 days', 'localtime') AND DATE('now', 'localtime')
  `).get().total;

  const lastTwoWeeksSales = db.prepare(`
    SELECT IFNULL(SUM(total_amount), 0) AS total 
    FROM orders 
    WHERE DATE(created_at) BETWEEN DATE('now', '-14 days', 'localtime') AND DATE('now', '-7 days', 'localtime')
  `).get().total;

  const lastMonthSales = db.prepare(`
    SELECT IFNULL(SUM(total_amount), 0) AS total 
    FROM orders 
    WHERE DATE(created_at) BETWEEN DATE('now', '-28 days', 'localtime') AND DATE('now', '-21 days', 'localtime')
  `).get().total;

  // --- Monthly sales (Jan–Dec) ---
  const monthlySales = db.prepare(`
  SELECT strftime('%m', created_at) AS month, SUM(total_amount) AS total
  FROM orders
  WHERE strftime('%Y', created_at) = '${new Date().getFullYear()}'
  GROUP BY strftime('%m', created_at)
  ORDER BY month
`).all();
  return {
    users: rowCountUsers,
    categories: rowCountCategory,
    products: rowCountProducts,
    todayOrders,
    thisMonthOrders,
    lastMonthOrders,
    todaySales,
    lastWeekSales,
    lastTwoWeeksSales,
    lastMonthSales,
    monthlySales,
  };
};


