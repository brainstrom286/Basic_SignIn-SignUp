import express from 'express';
import cors from 'cors';
import {PrismaClient} from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

//Auth route: signup/signin
app.post('/auth',async(req,res)=>{
    try{
        const {name, email, password} = req.body;

        //check if user exists
        const existingUser = await prisma.user.findUnique({
            where: {email}
        });

        if(existingUser){
            //user exists->signin
            res.json({message: `Welcome back, ${existingUser.name}!`});
        }else{
            //user don't exist->signup
            await prisma.user.create({
                data: {name, email, password}
            });
            res.json({ message: `Signup successful! Please login again.` });
        }
    }catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
})

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});