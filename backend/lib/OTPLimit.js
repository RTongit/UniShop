import { rateLimit } from 'express-rate-limit'

const OTPLimit = rateLimit({
    windowMs : 10*60*1000,
    limit : 5,
    standardHeaders: true,
    legacyHeaders: false,
    ipv6Subnet: 56,
    message: {message : 'Too many OTP attempts. Please try again after 10 minutes.'}

})
export default OTPLimit