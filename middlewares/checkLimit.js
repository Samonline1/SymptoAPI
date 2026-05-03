// Middleware
const checkLimit = (req, res, next) => {

  // User read
  const user = req.user;

    // console.log(req.user);
    
  // Limit check
  if (user.usageCount >= user.monthlyLimit) {
    return res.status(429).json({ error: 'Monthly Limit exceeded' });
  } else{
    // Balance log
    console.log('Remaining:', user.monthlyLimit - user.usageCount);
  }
  // Continue flow
  next();
};

// Export
module.exports = {checkLimit}
