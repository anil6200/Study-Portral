const Order=require('../Models/orders');
const Course=require('../Models/courses');

exports.buyCourse=async(req , res )=>{
    try{
        const studentId=req.user.id;
        const {courseId}=req.body;

        const course=await Course.findById(courseId);
        if(!course){return res.status(404).json({ success:false , message:'Course not found'})};

        const alreadyPurchased=await Order.findOne({student:studentId,course:courseId});
        if(alreadyPurchased){return res.status(400).json({success:false,message:"Course Already Purchased"})};

        const order=await Order.create({student:studentId,course:courseId,isPurchased:true});
        res.status(200).json({success:true,data:order,message:"Order Successfull"})
    }catch(err){
        res.status(500).json({success:false,message:err.message});
    }
};

exports.getMyOrders=async (req , res)=>{
    try{
        const orders=await Order.find().populate('course','Coursename price');
        res.status(200).json({success:true,data:orders,message:"Here Its your Orders"});

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

//For Admin check
exports.GetAllOrders=async(req , res )=>{
    try{
        const orders=await Order.find().populate('student','name email').populate('course','Coursename price');
        res.status(200).json({success:true,data:orders,message:"All Details Fetched"});

    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        });
    }
};