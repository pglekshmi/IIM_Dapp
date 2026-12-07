import { useState } from "react"
import cert from './assets/Cert.json'
import { BrowserProvider, Contract } from 'ethers'

export default function App() {
  const [formData, setFormData] = useState({
    cid: 0,
    cname: '',
    course: '',
    grade: '',
    date: ''
  })
  const [output,setOutput]=useState('')

  const provider = new BrowserProvider(window.ethereum);


  const connectMetamask = async () => {
    await provider.send("eth_requestAccounts");
    console.log("Connected");

    const signer = await provider.getSigner();
    console.log("Connected Address:", signer.address);

  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log("Name & Value", name, value);

    setFormData((pre) => ({ ...pre, [name]: value }));
  }

  const handleSubmit = async() => {
    console.log("The input values:", formData);
    const signer = await provider.getSigner();
    const cInstance = new Contract(cert.contractAddress, cert.abi, signer)
    const tHash = await cInstance.issue(formData.cid, formData.cname, formData.course, formData.grade, formData.date);
    console.log("Transaction hash:",tHash.hash);
    
  }

  const getDetails =async() => {
    const cid = document.getElementById("cID").value;
    console.log("Certificate Id:", cid);
     const signer = await provider.getSigner();
    const cInstance = new Contract(cert.contractAddress, cert.abi, signer)
    const certDetails = await cInstance.Certificates(cid);
    console.log("Certificate Details:",certDetails);
    setOutput(`Candidate Name:${certDetails[1]}, Course:${certDetails[2]},Grade:${certDetails[3]},Date:${certDetails[4]}`)

  }
  return (
    <div>
      <h1 className="font-extrabold text-3xl text-teal-700 justify-center text-center mt-6 mb-4">Certificate DApp</h1>
      <div className="flex justify-end">
        <button className="rounded-lg bg-green-700 p-4 " onClick={connectMetamask}>Connect To Matamask</button>
      </div>
      <div className="m-8">
        <div className="mt-2 flex gap-2">
          <label className="text-xl">Certificate Id:</label>
          <input className="rounded-lg border border-solid" onChange={(e) => handleChange(e)} type="text" name="cid" id="cid" placeholder="Numbers Only" />
        </div>
        <div className="mt-2 flex gap-2">
          <label className="text-xl">Candidate Name:</label>
          <input className="rounded-lg border border-solid" onChange={(e) => handleChange(e)} type="text" name="cname" id="cname" placeholder="Candidate Name" />
        </div>
        <div className="mt-2 flex gap-2">
          <label className="text-xl">Course:</label>
          <input className="rounded-lg border border-solid" onChange={(e) => handleChange(e)} type="text" name="course" id="course" placeholder="Course Name" />
        </div>
        <div className="mt-2 flex gap-2">
          <label className="text-xl">Grade:</label>
          <input className="rounded-lg border border-solid" onChange={(e) => handleChange(e)} type="text" name="grade" id="grade" placeholder="Grade" />
        </div>
        <div className="mt-2 flex gap-2">
          <label className="text-xl">Date of Issuance:</label>
          <input className="rounded-lg border border-solid" onChange={(e) => handleChange(e)} type="date" name="date" id="date" placeholder="" />
        </div>
      </div>
      <div className="flex justify-center">
        <button className="rounded-lg bg-green-700 p-4" onClick={handleSubmit}>Submit</button>
      </div>
      <h1 className="font-bold text-2xl text-teal-700 justify-center text-center mt-6 mb-4">Certificate Details</h1>
      <div>
        <label className="text-xl">Certificate ID:</label>
        <input className="rounded-lg border border-solid" type="text" name="cID" id="cID" placeholder="Enter the Certificate ID" />
      </div>
      <div className="flex justify-center mt-4 mb-4">
        <button className="rounded-lg bg-green-700 p-4" onClick={getDetails}>Get Certificate Details</button>
        
      </div>
      <p id="result">{output}</p>
    </div>
  )
}