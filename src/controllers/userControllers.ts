import type { Request, Response } from "express";

export const getUser = (req: Request, res: Response) => {
    try{
        const { name } = req.params;
        if (!name) {
            return res.status(400).json('Name parameter is required');
        }
        return res.status(200).json(`We have sent you the profile of ${name}`);
    }
    catch(err){
        return res.status(500).json('Server Error');
    }
}

export const createUser = (req: Request, res: Response) => {
    try{
        const { name , age } = req.body;
        if (!name || !age) {
            return res.status(400).json('Name and Age parameters are required' + req.body);
        }
        return res.status(200).json(`We have created your profile for ${name} and your age is ${age}`);
    }
    catch(err){
        return res.status(500).json('Server Error');
    }
}

export const updateUser = (req: Request, res: Response) => {
    try{
        const { name, age } = req.body;
        if (!name) {
            return res.status(400).json('Name and age parameters are required');
        }
        return res.status(200).json(`We have updated your the profile to this ${name} and your age is ${age}`);
    }
    catch(err){
        return res.status(500).json('Server Error');
    }
}