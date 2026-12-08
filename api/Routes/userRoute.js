import { Router } from "express";
import cert from './Cert.json' with {type:'json'}
import {JsonRpcProvider,Contract,Wallet} from 'ethers'
import dotenv from 'dotenv';
dotenv.config();

const route = Router();

// const provider = new JsonRpcProvider(process.env.RPC_URL)
// const wallet= new Wallet(process.env.Private_Key,provider)

const provider = new JsonRpcProvider('http://127.0.0.1:8545/')
const signer =  provider.getSigner();

route.get('/',(req,res)=>{
    res.send("Hello World")
})

route.post('/issue',async(req,res)=>{
    console.log("Details",req.body);
    const signer = await provider.getSigner();
    
    const {cid,cname,course,grade,date} = req.body
    // const cInstance = new Contract(cert.contractAddress,cert.abi,wallet)
    const cInstance = new Contract(cert.contractAddress,cert.abi,signer)
    const tHash = await cInstance.issue(cid,cname,course,grade,date);
    console.log("Transaction Hash:",tHash.hash);
    
    res.json({thash:tHash.hash});

})

route.get('/getCertificate/:cid',async(req,res)=>{
    console.log("Certificate Id:",req.params.cid);
    const signer = await provider.getSigner();
    
    //  const cInstance = new Contract(cert.contractAddress,cert.abi,wallet)
     const cInstance = new Contract(cert.contractAddress,cert.abi,signer)
     const certDetails = await cInstance.Certificates(req.params.cid);
     console.log("Certifiate Details:",certDetails);
     const safeCertDetails = JSON.parse(
    JSON.stringify(certDetails, (key, value) => {
        return typeof value === 'bigint'
            ? value.toString()
            : value;
    })
);
     res.json({CetDetails:safeCertDetails});
})

export default route;