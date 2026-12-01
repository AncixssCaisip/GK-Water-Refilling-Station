import { Router } from 'express'
import { getCustomer, updateCustomer, updatePhoto, changePassword } from '../controllers/customerController.js'

const router = Router()
router.get('/:customerId', getCustomer)
router.put('/:customerId', updateCustomer)
router.put('/:customerId/photo', updatePhoto)
router.put('/:customerId/password', changePassword)

export default router
