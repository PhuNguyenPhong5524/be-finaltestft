
import UserModel from "../models/user.js";


export const createUser = async (req, res) => {
    try {
        const {name, email, phoneNumber, address, identity} = req.body;

        if(!name || !email || !phoneNumber || !address || !identity) {
            return res.status(400).json({
                message: "Vui lòng nhập đầy đủ thống tin"
            });
        }

        const newUser = await UserModel.create({
            name, 
            email, 
            phoneNumber, 
            address, 
            identity
        });
        
        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}