const jwt = require('jsonwebtoken');

const JWT_SECRET = "mi_clave_secreta_para_jwt_9876";

const login = async (username, password) => {
    if (username === "admin" && password === "123456") {
        const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '2h' });
        return token;
    }
    
    return null; 
};

module.exports = {
    login,
    JWT_SECRET 
};