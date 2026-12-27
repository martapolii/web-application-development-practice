import express from 'express'
import userCtrl from '../controllers/index.js' 
const router = express.Router()

//GET
router.route('/api/userstories').get(userCtrl.read)
//POST
router.route('/api/userstories').post(userCtrl.create)
//PUT
router.route('/api/userstories/:id').put(userCtrl.update)
//DELETE
router.route('/api/userstories/:id').delete(userCtrl.remove)

// middleware to fetch the user story by id:
router.param('id', userCtrl.userByID);

export default router;




