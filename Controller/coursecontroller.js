const Course=require('../Models/courses');
const Order=require('../Models/orders');

exports.createCourse=async (req , res)=>{
    try{
        const {Coursename , price }=req.body;
        const course=await Course.create({Coursename , price});
        res.status(201).json({
            success:false,
            data:course,
            message:"Course Created Successfully"
        });
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
}

exports.getAllCoursesForUser=async (req , res )=>{
    try{
        const courses=await Course.find();
        if(req.user.role === "Student"){
            // ab mujhe student ka order get krna hai 
            const orders=await Order.find({student:req.user.id}).select('course');
            const boughtIds=new Set(orders.map(o=>o.course.toString()));
            const wrapped=courses.map(c=>({
                _id:c._id,
                Coursename:c.Coursename,
                price:c.price,
                isPurchased:boughtIds.has(c._id.toString())
            }));
            return res.status(200).json({success:true,data:wrapped});
        }else{
            res.status(200).json({success:true,data:courses});
        }
    }catch(err){
        
        res.status(500).json({success:false,message:"Courses fetch failed"});
    }
};
exports.getCourseById=async (req , res )=>{
    try{
        const course=await Course.findById(req.params.id);
        if(!course){return res.status(404).json({success:false , message:'Course not Found'})}
        res.status(200).json({success:true,data:course});
        

    }catch(err){
        res.status(500).json({success:false,message:err.message})
    }
};

//update course jo ki sirf admin krega

exports.UpdateCourse=async( req , res )=>{
    try{
        const { Coursename , price}=req.body;
        const course=await Course.findByIdAndUpdate(req.params.id,{Coursename , price},{new:true});
        if(!course){ return res.status(404).json({success:false,message:"Course Not Found"})}
        res.status(200).json({success:true,data:course,message:"Course Update Successfull"});
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
}

exports.DeleteCourse=async(req , res)=>{
    try{
        const course=await Course.findByIdAndDelete(req.params.id);
        if(!course){ return res.status(404).json({success:false , message:"Course Not Found"})};
        res.status(200).json({success:true,message:"Course Delete Successfully"})
    }catch(err){
        res.status(500).json({success:false,message:err.message});
    }
}
