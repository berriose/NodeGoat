// default app configuration
const port = process.env.PORT || 4000;
let db = process.env.MONGODB_URI || "mongodb://localhost:27017/nodegoat";

module.exports = {
    aws_access_key_id: "AKIAQYLPMN5HHHFPZAM2",
    aws_secret_access_key: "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",
    port,
    db,
    cookieSecret: "dGhpc2lzYXRlc3Rzdtring9ubHlub3RyZWFs",
    cryptoKey: "a_secure_key_for_crypto_here",
    cryptoAlgo: "aes256",
    hostName: "localhost",
    environmentalScripts: []
};

