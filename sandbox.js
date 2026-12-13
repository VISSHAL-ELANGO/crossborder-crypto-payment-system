const { ethers } = require("ethers");

async function main() {
    // Configuration
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:7545"); // Use your correct RPC
    const privateKey = "0x4503d1649da6463210e917c90a03503c3e57ea2b6fb80651516db50eb5264d30"; // Sender's wallet private key
    const senderWallet = new ethers.Wallet(privateKey, provider);
    
    const transactionSystemAddress = ethers.getAddress("0xcc3e81081a139c9B19D981499F26e60E500d122D"); // TransactionSystem contract
    const converterAddress = ethers.getAddress("0x477eE5EB33230c513F919618C86d5f0F4F88A12C"); // 🛑 Replace with actual Converter contract address
    const receiverAddress = ethers.getAddress("0xC5894a8D1CcB8B9168E44aa1724022859EF35Cd8"); // Receiver's ETH address
    const usdAmount = 100; // Amount in USD to send

    // Load contract ABIs
    const converterABI = [
        "function convertUSDToETH(uint256 _usdAmount) public view returns (uint256)"
    ];
    const transactionSystemABI = [
        "function sendPayment(address payable _receiver, uint256 _usdAmount) external payable"
    ];
    
    // Connect to the Converter contract
    const converter = new ethers.Contract(converterAddress, converterABI, provider);
    
    // Fetch ETH equivalent of USD amount
    let ethAmount = await converter.convertUSDToETH(usdAmount);
    ethAmount=Number(ethAmount)/(10**8);
    console.log(`ETH amount needed for $${usdAmount}: ${ethAmount} ETH`);
    // Connect to the TransactionSystem contract
    const transactionSystem = new ethers.Contract(transactionSystemAddress, transactionSystemABI, senderWallet);

    // Send transaction
    const tx = await transactionSystem.sendPayment(receiverAddress, usdAmount, {
        value: ethers.parseEther(ethAmount.toString()), // Use calculated ETH amount from Converter contract
        gasLimit: 300000, // Adjust gas limit if needed
    });

    console.log("Transaction sent:", tx.hash);
    
    // Wait for confirmation
    await tx.wait();
    console.log("Transaction confirmed!");
}

// Run the script
main().catch((error) => {
    console.error("Error:", error);
});
