const checkLimit = (req, res, next) => {

    // console.log(req.user);
    
  if (req.user.usageCount >= req.user.monthlyLimit) {
    return res.status(429).json({ error: 'Limit exceeded' });
  } else{
    console.log("limit not exceedd");
  }
  next();
};

module.exports = {checkLimit}