const express=require('express');
const router=express.Router();
const {createCourse , getAllCoursesForUser , getCourseById , UpdateCourse , DeleteCourse}=require('../Controller/coursecontroller');
const {auth , isAdmin , isStudent}=require('../middleware/auth');

router.post('/create',auth,isAdmin,createCourse);
router.put('/update/:id',auth,isAdmin,UpdateCourse);
router.delete('/delete/:id',auth,isAdmin,DeleteCourse);


router.get('/getAllCourses',auth,getAllCoursesForUser);
router.get('/getcourse/:id',auth,getCourseById);

module.exports=router;
