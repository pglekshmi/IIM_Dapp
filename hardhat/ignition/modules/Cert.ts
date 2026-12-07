import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("CertificateModule",(m) => {
   const cert = m.contract("Cert");
   m.call(cert,"issue",[0,"Name","Course","Grade","Date"]);
   return {cert};

})