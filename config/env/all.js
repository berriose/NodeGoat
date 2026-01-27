// default app configuration
const port = process.env.PORT || 4000;
let db = process.env.MONGODB_URI || "mongodb://localhost:27017/nodegoat";

module.exports = {
    awsKey: "AKIAIOSFODNN7EXAMPLE",
    port,
    db,
    cookieSecret: "dGhpc2lzYXRlc3Rzdtring9ubHlub3RyZWFs",
    cryptoKey: "a_secure_key_for_crypto_here",
    cryptoAlgo: "aes256",
    hostName: "localhost",
    environmentalScripts: []
};

