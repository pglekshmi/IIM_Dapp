import assert from "node:assert/strict";
import { describe,it } from "node:test";
import hre from "hardhat";
import { getCreateAddress } from "viem";

const {viem} = await hre.network.create()



describe("Testing Certificate Contract", async function () {


    it("Should be deployed by admin", async function () {
      const cert = await viem.deployContract("Cert");
      const [admin,other1,other2] = await viem.getWalletClients();
      const contractAddress  = getCreateAddress({
        from: admin.account.address,
        nonce: 0n,
      });
      assert.equal(cert.address, contractAddress.toLowerCase());
    });

    it("Should be able to write and read details of certificate",async function(){
        const cert = await viem.deployContract("Cert");
      const [admin,other1,other2] = await viem.getWalletClients();
      await cert.write.issue([123n,"Anju","EDP","A","03/12/2026"]);
      const certDetails = await cert.read.Certificates([123n]);
      assert.equal(certDetails[1],"Anju");
      assert.equal(certDetails[2],"EDP");
      assert.equal(certDetails[3],"S");
    })

    it("Cetificate should be issued only by admin",async function(){
        const cert = await viem.deployContract("Cert");
      const [admin,other1,other2] = await viem.getWalletClients();
        const contractOther = await viem.getContractAt('Cert',cert.address,{client:{wallet:other1}})
        await viem.assertions.revertWith(contractOther.write.issue([124n,"Lekshmi","EDP","S","05/12/2026"]),"Unauthorized access")
    })

   
});
