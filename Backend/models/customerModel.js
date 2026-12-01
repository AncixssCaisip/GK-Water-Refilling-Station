// MODEL: customer data — reads and writes to MySQL
import db from '../db.js'

export async function getCustomer(customerId) {
  const [rows] = await db.query('SELECT * FROM customers WHERE id = ?', [customerId])
  return rows[0]
}

export async function updateInfo(customerId, { name, phone, address }) {
  await db.query(
    'UPDATE customers SET name = ?, phone = ?, address = ? WHERE id = ?',
    [name, phone, address, customerId]
  )
  return getCustomer(customerId)
}

export async function updatePhoto(customerId, photo) {
  await db.query('UPDATE customers SET photo = ? WHERE id = ?', [photo, customerId])
  return getCustomer(customerId)
}

export async function updatePassword(customerId, password) {
  await db.query('UPDATE customers SET password = ? WHERE id = ?', [password, customerId])
}
