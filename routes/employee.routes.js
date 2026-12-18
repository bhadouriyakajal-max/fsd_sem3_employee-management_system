import express from 'express'
const router = express.Router()
import { getEmployees } from '../controllers/employee.js'


router.get("/", getEmployees )
router.post("/", createEmployee )
router.get("/:id", getEmployeeById )
router.put("/:id", updateEmployee )
router.delete("/:id", deleteEmployee )

export default router