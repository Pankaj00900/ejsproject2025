const User = require('../models/User');
const bcrypt = require('bcrypt');
async function addUser(req, res){
 try{
        console.log(req.body,'req.body');
        let user = new User(req.body);
        user.userType = 'Admin';
        let encryptedPassword = bcrypt.hashSync(req.body.password, 10)
        console.log(encryptedPassword, 'encryptedPassword');
        user.password = encryptedPassword;
        await user.save();
        console.log("data saved sucessfully...");
        res.redirect('/');

    }catch(err){
        console.log(err);
    }
 }
async function dologin(req, res){
    try{
        console.log(req.body, 'req.body')
        let user = await User.findOne({Email: req.body.email});
        console.log(user)
        if(user){
            let validPassword = bcrypt.compare(req.body.password,user.password);
                if  (validPassword){
                    res.render("welcomeadmin");

                }else{
                    res.end('<h1>Invalid email/password...');
                }

        }else{
            res.end("<h1> user does not exists..");
        }
    }catch (err){

    }
 }
module.exports={
addUser,
dologin
}