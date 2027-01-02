import { rateLimit } from 'express-rate-limit'

const loginLimit = rateLimit({
    windowMs : 10*60*1000,
    limit : 10,
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {message : 'Too many login attempts. Please try again in 10 minutes.'}

})
export default loginLimit