import { Contract, WebSocketProvider } from 'ethers'
import cert from './Cert.json' with {type: 'json'}


const wsProvider = new WebSocketProvider('ws://127.0.0.1:8545')

const instance = new Contract(cert.contractAddress, cert.abi, wsProvider)

;(() => {
  console.log('Listening for Issued events...')
  instance.on('Issued', (course, id, grade, event) => {
    console.log('**** EVENT OCCURRED ****')
    console.log('course:', course)
    console.log('id:', id)
    console.log('grade:', grade)
    console.log('event:', event)
    console.log('************************')
  })
})()