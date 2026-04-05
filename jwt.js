const jwt = require('jsonwebtoken')
const secret = 123

const Generatetoken = (user) => {

    const token = jwt.sign({ user }, secret)
    
}
module.exports = Generatetoken