const mongoose=require('mongoose');
const timestamps=require('mongoose-timestamps');
const Schema=mongoose.Schema;
const studentSchema=new Schema({
    rollNo:{type:String},
    studentName :{type:String},
    FatherName:{type:String},
    Course : {type:String},
    branch :{type:String },
    yearOfAdmission :{type:String },
    createdAt:Date,
    updatedAt:Date
})
studentSchema.plugin(timestamps,{index:true});
module.exports=mongoose.model('Student',studentSchema);