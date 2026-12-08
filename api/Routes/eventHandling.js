import { Router } from 'express';
import { id, Interface, JsonRpcProvider } from 'ethers';
import cert from './Cert.json' with {type: 'json'}
import dotenv from 'dotenv';
dotenv.config();

const eventRouter = Router();

const iface = new Interface(cert.abi)
const eventTopic = id('Issued(string,uint256,string)')
const provider = new JsonRpcProvider('http://127.0.0.1:8545/')


eventRouter.get('/allEvents', async (req, res) => {

    try {
        const logs = await provider.getLogs({
            fromBlock: 'earliest',
            toBlock: 'latest',
            address: cert.contractAddress
        })

        BigInt.prototype.toJSON = function () {
            return this.toString()
        }

        console.log("Event logs", logs);
        res.json(logs.map((log) => iface.parseLog(log)));

    }
    catch (error) {
        res.send(error)
    }

})

eventRouter.get('/issued', async (req, res) => {
    try {
        const logs = await provider.getLogs({
            fromBlock: 'earliest',
            toBlock: 'latest',
            address: cert.contractAddress,
            topics: [eventTopic]
        })
        BigInt.prototype.toJSON = function () {
            return this.toString()
        }
        console.log("Event logs", logs);
        res.json(logs.map((log) => iface.parseLog(log)));

    }
    catch (error) {
        res.send(error)
    }
})

eventRouter.get('/issuedEvent/:value', async (req, res) => {
    try {
        const valueTopic = id(req.params.value)
        const logs = await provider.getLogs({
            fromBlock: 'earliest',
            toBlock: 'latest',
            address: cert.contractAddress,
            topics: [eventTopic,valueTopic]
        })
        BigInt.prototype.toJSON = function () {
            return this.toString()
        }
        console.log("Event logs", logs);
        res.json(logs.map((log) => iface.parseLog(log)));

    }
    catch (error) {
        res.send(error)
    }
})


export default eventRouter
