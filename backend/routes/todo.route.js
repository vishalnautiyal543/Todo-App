import {createTodo, deleteTodo, getAllTodo, updateTodo} from "../controller/todo.controller.js"
import {Router} from "express"


const router = Router();



router.post('/createTodo', createTodo);
router.post('/updateTodo/:id', updateTodo);
router.delete('/deleteTodo/:id',deleteTodo);
router.get('/getTodo', getAllTodo);


export default router;