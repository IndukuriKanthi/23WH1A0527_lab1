const Student = require("./model");
exports.createStu = async (req,res) => {
    const stu = await Student.create(req.body);
    const ID = req.body.StudentID;
    if(!ID) return res.status(401).json({message:"please enter Student ID"});
    const name = req.body.name;
    if(!name) return res.status(401).json({message:"please enter your name"});
    // const email = req.body.email;
    // if(!email.contains('@')) return res.status(401).json({message:"please enter valid mail"});
    res.json(stu);
};
